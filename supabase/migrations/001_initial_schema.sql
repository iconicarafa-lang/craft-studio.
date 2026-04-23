-- Craft Studio Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================
-- CATEGORIES
-- ============================================
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  image_path TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- PRODUCTS
-- ============================================
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,

  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,

  price DECIMAL(10,2),
  price_on_request BOOLEAN DEFAULT false,

  featured BOOLEAN DEFAULT false,
  in_stock BOOLEAN DEFAULT true,

  dimensions JSONB,
  materials TEXT,

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- PRODUCT IMAGES
-- ============================================
CREATE TABLE IF NOT EXISTS product_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,

  path TEXT NOT NULL,
  alt TEXT,

  is_primary BOOLEAN DEFAULT false,
  sort_order INTEGER DEFAULT 0,

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- CONTACT MESSAGES
-- ============================================
CREATE TABLE IF NOT EXISTS contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  name TEXT,
  email TEXT,
  phone TEXT,
  message TEXT,

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- INDEXES
-- ============================================
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
CREATE INDEX IF NOT EXISTS idx_products_featured ON products(featured);
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_product_images_product ON product_images(product_id);
CREATE INDEX IF NOT EXISTS idx_categories_slug ON categories(slug);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE product_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Public read access for categories
CREATE POLICY "Categories are publicly readable" ON categories
  FOR SELECT USING (true);

-- Public read access for products
CREATE POLICY "Products are publicly readable" ON products
  FOR SELECT USING (true);

-- Public read access for product_images
CREATE POLICY "Product images are publicly readable" ON product_images
  FOR SELECT USING (true);

-- Only authenticated users can insert contact messages
CREATE POLICY "Anyone can insert contact messages" ON contact_messages
  FOR INSERT WITH CHECK (true);

-- Service role can do everything (admin panel)
CREATE POLICY "Service role full access categories" ON categories
  USING (auth.role() = 'service_role');

CREATE POLICY "Service role full access products" ON products
  USING (auth.role() = 'service_role');

CREATE POLICY "Service role full access product_images" ON product_images
  USING (auth.role() = 'service_role');

CREATE POLICY "Service role full access contact_messages" ON contact_messages
  USING (auth.role() = 'service_role');
