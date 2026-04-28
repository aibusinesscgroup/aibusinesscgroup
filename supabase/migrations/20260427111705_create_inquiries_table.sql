/*
  # Create inquiries table for green embalming landing page

  1. New Tables
    - `inquiries`
      - `id` (uuid, primary key)
      - `organization_name` (text) - 組織・会社名
      - `organization_type` (text) - 組織種別（葬儀社・病院・介護施設・自治体）
      - `contact_name` (text) - 担当者名
      - `email` (text) - メールアドレス
      - `phone` (text) - 電話番号
      - `message` (text) - お問い合わせ内容
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on `inquiries` table
    - Add policy for anonymous users to insert (submit inquiry)
    - No read policy for public (data is admin-only)
*/

CREATE TABLE IF NOT EXISTS inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_name text NOT NULL DEFAULT '',
  organization_type text NOT NULL DEFAULT '',
  contact_name text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  phone text NOT NULL DEFAULT '',
  message text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit an inquiry"
  ON inquiries
  FOR INSERT
  TO anon
  WITH CHECK (true);
