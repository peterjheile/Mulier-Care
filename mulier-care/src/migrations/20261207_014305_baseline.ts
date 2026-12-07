import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_content_text_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_pages_blocks_stats_row_text_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_pages_blocks_giving_directory_monetary_priority" AS ENUM('standard', 'priority');
  CREATE TYPE "public"."enum_pages_blocks_giving_directory_monetary_link_type" AS ENUM('none', 'page', 'external');
  CREATE TYPE "public"."enum_pages_blocks_giving_directory_goods_priority" AS ENUM('standard', 'priority');
  CREATE TYPE "public"."enum_pages_blocks_giving_directory_goods_link_type" AS ENUM('none', 'page', 'external');
  CREATE TYPE "public"."enum_pages_blocks_quote_impact" AS ENUM('low', 'medium', 'high');
  CREATE TYPE "public"."enum_pages_blocks_cta_impact" AS ENUM('low', 'high');
  CREATE TYPE "public"."enum_pages_blocks_cta_primary_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_cta_secondary_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_gift_impact_gift_options_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_blocks_gift_impact_button_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_hero_type" AS ENUM('highImpact', 'lowImpact');
  CREATE TYPE "public"."enum_pages_hero_primary_button_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_hero_secondary_button_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_pages_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__pages_v_blocks_content_text_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_stats_row_text_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_giving_directory_monetary_priority" AS ENUM('standard', 'priority');
  CREATE TYPE "public"."enum__pages_v_blocks_giving_directory_monetary_link_type" AS ENUM('none', 'page', 'external');
  CREATE TYPE "public"."enum__pages_v_blocks_giving_directory_goods_priority" AS ENUM('standard', 'priority');
  CREATE TYPE "public"."enum__pages_v_blocks_giving_directory_goods_link_type" AS ENUM('none', 'page', 'external');
  CREATE TYPE "public"."enum__pages_v_blocks_quote_impact" AS ENUM('low', 'medium', 'high');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_impact" AS ENUM('low', 'high');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_primary_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_cta_secondary_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_gift_impact_gift_options_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_blocks_gift_impact_button_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_version_hero_type" AS ENUM('highImpact', 'lowImpact');
  CREATE TYPE "public"."enum__pages_v_version_hero_primary_button_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_version_hero_secondary_button_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum__pages_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'editor');
  CREATE TYPE "public"."enum_jobs_opportunity_type" AS ENUM('paid', 'volunteer');
  CREATE TYPE "public"."enum_jobs_priority" AS ENUM('normal', 'high', 'urgent');
  CREATE TYPE "public"."enum_jobs_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__jobs_v_version_opportunity_type" AS ENUM('paid', 'volunteer');
  CREATE TYPE "public"."enum__jobs_v_version_priority" AS ENUM('normal', 'high', 'urgent');
  CREATE TYPE "public"."enum__jobs_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_events_event_status" AS ENUM('scheduled', 'cancelled');
  CREATE TYPE "public"."enum_events_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__events_v_version_event_status" AS ENUM('scheduled', 'cancelled');
  CREATE TYPE "public"."enum__events_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_team_members_group" AS ENUM('leadership', 'medical', 'spiritual', 'board');
  CREATE TYPE "public"."enum_team_members_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__team_members_v_version_group" AS ENUM('leadership', 'medical', 'spiritual', 'board');
  CREATE TYPE "public"."enum__team_members_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_testimonies_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__testimonies_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_popups_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__popups_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_redirects_to_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_forms_confirmation_type" AS ENUM('message', 'redirect');
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_folders_folder_type" AS ENUM('media');
  CREATE TYPE "public"."enum_header_nav_items_links_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_header_nav_items_type" AS ENUM('link', 'group');
  CREATE TYPE "public"."enum_header_nav_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_footer_nav_items_link_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_site_settings_social_links_platform" AS ENUM('facebook', 'instagram', 'linkedin', 'youtube', 'tiktok', 'x', 'other');
  CREATE TABLE "pages_blocks_content_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text_position" "enum_pages_blocks_content_text_position" DEFAULT 'left',
  	"eyebrow" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_accordion_gallery_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_accordion_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'How we help',
  	"title" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_stats_row_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"title" varchar,
  	"value" numeric,
  	"prefix" varchar,
  	"suffix" varchar
  );
  
  CREATE TABLE "pages_blocks_stats_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text_position" "enum_pages_blocks_stats_row_text_position" DEFAULT 'left',
  	"title" varchar,
  	"subtitle" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_job_listings" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'Find your place',
  	"title" varchar DEFAULT 'Make a difference with us.',
  	"description" varchar DEFAULT 'Explore opportunities to share your time, skills, and compassion in support of mothers and their families.',
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faq_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb
  );
  
  CREATE TABLE "pages_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"form_id" integer,
  	"enable_intro" boolean,
  	"intro_content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_event_listings" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'COME TOGETHER',
  	"title" varchar DEFAULT 'Good things happen when we gather.',
  	"description" varchar DEFAULT 'Join us for meaningful moments that bring our community together in support of mothers and families.',
  	"limit" numeric DEFAULT 6,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_mission_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"statement" varchar,
  	"accent_phrase" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_giving_directory_monetary_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"instruction" varchar
  );
  
  CREATE TABLE "pages_blocks_giving_directory_monetary" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"impact" varchar,
  	"priority" "enum_pages_blocks_giving_directory_monetary_priority" DEFAULT 'standard',
  	"note" varchar,
  	"link_type" "enum_pages_blocks_giving_directory_monetary_link_type" DEFAULT 'none',
  	"link_label" varchar,
  	"page_id" integer,
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_giving_directory_goods_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"instruction" varchar
  );
  
  CREATE TABLE "pages_blocks_giving_directory_goods" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"impact" varchar,
  	"priority" "enum_pages_blocks_giving_directory_goods_priority" DEFAULT 'standard',
  	"note" varchar,
  	"link_type" "enum_pages_blocks_giving_directory_goods_link_type" DEFAULT 'none',
  	"link_label" varchar,
  	"page_id" integer,
  	"url" varchar
  );
  
  CREATE TABLE "pages_blocks_giving_directory" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"money_title" varchar DEFAULT 'Give financially',
  	"money_intro" varchar DEFAULT 'Choose the giving method that works best for you.',
  	"goods_title" varchar DEFAULT 'Give supplies',
  	"goods_intro" varchar DEFAULT 'See which items the team is requesting before you shop or plan a drop-off.',
  	"block_name" varchar
  );
  
  CREATE TABLE "t_videos_testimonies" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"testimony_id" integer
  );
  
  CREATE TABLE "t_videos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "t_highlights_testimonies" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"testimony_id" integer
  );
  
  CREATE TABLE "t_highlights" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "t_grid_testimonies" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"testimony_id" integer
  );
  
  CREATE TABLE "t_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"quote" varchar,
  	"attribution" varchar,
  	"impact" "enum_pages_blocks_quote_impact" DEFAULT 'medium',
  	"block_name" varchar
  );
  
  CREATE TABLE "team_high_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"member_id" integer
  );
  
  CREATE TABLE "team_high" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "team_medium_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"member_id" integer
  );
  
  CREATE TABLE "team_medium" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "team_low_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"member_id" integer
  );
  
  CREATE TABLE "team_low" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"impact" "enum_pages_blocks_cta_impact" DEFAULT 'low',
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"primary_link_label" varchar,
  	"primary_link_type" "enum_pages_blocks_cta_primary_link_type" DEFAULT 'reference',
  	"primary_link_url" varchar,
  	"primary_link_new_tab" boolean DEFAULT false,
  	"enable_secondary_link" boolean DEFAULT false,
  	"secondary_link_label" varchar,
  	"secondary_link_type" "enum_pages_blocks_cta_secondary_link_type" DEFAULT 'reference',
  	"secondary_link_url" varchar,
  	"secondary_link_new_tab" boolean DEFAULT false,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_gift_impact_gift_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"amount" numeric,
  	"title" varchar,
  	"description" varchar,
  	"link_type" "enum_pages_blocks_gift_impact_gift_options_link_type" DEFAULT 'reference',
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "pages_blocks_gift_impact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'YOUR GENEROSITY AT WORK',
  	"title" varchar DEFAULT 'What your gift makes possible.',
  	"description" varchar,
  	"button_label" varchar DEFAULT 'Give this amount',
  	"button_link_type" "enum_pages_blocks_gift_impact_button_link_type" DEFAULT 'reference',
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"note" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_rich_text_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_contact_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'Get in touch',
  	"title" varchar DEFAULT 'We would love to hear from you.',
  	"description" varchar,
  	"form_id" integer,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"hero_type" "enum_pages_hero_type" DEFAULT 'lowImpact',
  	"hero_background_image_id" integer,
  	"hero_title" varchar,
  	"hero_high_impact_title" jsonb,
  	"hero_logo_image_id" integer,
  	"hero_subtitle" varchar,
  	"hero_primary_button_label" varchar DEFAULT 'Give Today',
  	"hero_primary_button_type" "enum_pages_hero_primary_button_type" DEFAULT 'reference',
  	"hero_primary_button_url" varchar,
  	"hero_primary_button_new_tab" boolean DEFAULT false,
  	"hero_secondary_button_label" varchar DEFAULT 'Learn More',
  	"hero_secondary_button_type" "enum_pages_hero_secondary_button_type" DEFAULT 'reference',
  	"hero_secondary_button_url" varchar,
  	"hero_secondary_button_new_tab" boolean DEFAULT false,
  	"hero_enable_c_t_a" boolean DEFAULT false,
  	"hero_cta_label" varchar DEFAULT 'Give Today',
  	"hero_cta_page_id" integer,
  	"meta_title" varchar,
  	"meta_image_id" integer,
  	"meta_description" varchar,
  	"published_at" timestamp(3) with time zone,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_pages_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer
  );
  
  CREATE TABLE "_pages_v_blocks_content_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text_position" "enum__pages_v_blocks_content_text_position" DEFAULT 'left',
  	"eyebrow" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_accordion_gallery_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_accordion_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'How we help',
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_stats_row_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"icon_id" integer,
  	"title" varchar,
  	"value" numeric,
  	"prefix" varchar,
  	"suffix" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_stats_row" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text_position" "enum__pages_v_blocks_stats_row_text_position" DEFAULT 'left',
  	"title" varchar,
  	"subtitle" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_job_listings" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'Find your place',
  	"title" varchar DEFAULT 'Make a difference with us.',
  	"description" varchar DEFAULT 'Explore opportunities to share your time, skills, and compassion in support of mothers and their families.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_form_block" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"form_id" integer,
  	"enable_intro" boolean,
  	"intro_content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_event_listings" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'COME TOGETHER',
  	"title" varchar DEFAULT 'Good things happen when we gather.',
  	"description" varchar DEFAULT 'Join us for meaningful moments that bring our community together in support of mothers and families.',
  	"limit" numeric DEFAULT 6,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_mission_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"statement" varchar,
  	"accent_phrase" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_giving_directory_monetary_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"instruction" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_giving_directory_monetary" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"impact" varchar,
  	"priority" "enum__pages_v_blocks_giving_directory_monetary_priority" DEFAULT 'standard',
  	"note" varchar,
  	"link_type" "enum__pages_v_blocks_giving_directory_monetary_link_type" DEFAULT 'none',
  	"link_label" varchar,
  	"page_id" integer,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_giving_directory_goods_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"instruction" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_giving_directory_goods" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"impact" varchar,
  	"priority" "enum__pages_v_blocks_giving_directory_goods_priority" DEFAULT 'standard',
  	"note" varchar,
  	"link_type" "enum__pages_v_blocks_giving_directory_goods_link_type" DEFAULT 'none',
  	"link_label" varchar,
  	"page_id" integer,
  	"url" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_giving_directory" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"money_title" varchar DEFAULT 'Give financially',
  	"money_intro" varchar DEFAULT 'Choose the giving method that works best for you.',
  	"goods_title" varchar DEFAULT 'Give supplies',
  	"goods_intro" varchar DEFAULT 'See which items the team is requesting before you shop or plan a drop-off.',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_t_videos_v_testimonies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"testimony_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_t_videos_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_t_highlights_v_testimonies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"testimony_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_t_highlights_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_t_grid_v_testimonies" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"testimony_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_t_grid_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"quote" varchar,
  	"attribution" varchar,
  	"impact" "enum__pages_v_blocks_quote_impact" DEFAULT 'medium',
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_team_high_v_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"member_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_team_high_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_team_medium_v_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"member_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_team_medium_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_team_low_v_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"member_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_team_low_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"impact" "enum__pages_v_blocks_cta_impact" DEFAULT 'low',
  	"eyebrow" varchar,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"primary_link_label" varchar,
  	"primary_link_type" "enum__pages_v_blocks_cta_primary_link_type" DEFAULT 'reference',
  	"primary_link_url" varchar,
  	"primary_link_new_tab" boolean DEFAULT false,
  	"enable_secondary_link" boolean DEFAULT false,
  	"secondary_link_label" varchar,
  	"secondary_link_type" "enum__pages_v_blocks_cta_secondary_link_type" DEFAULT 'reference',
  	"secondary_link_url" varchar,
  	"secondary_link_new_tab" boolean DEFAULT false,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_gift_impact_gift_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"amount" numeric,
  	"title" varchar,
  	"description" varchar,
  	"link_type" "enum__pages_v_blocks_gift_impact_gift_options_link_type" DEFAULT 'reference',
  	"link_url" varchar,
  	"link_new_tab" boolean DEFAULT false,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_gift_impact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'YOUR GENEROSITY AT WORK',
  	"title" varchar DEFAULT 'What your gift makes possible.',
  	"description" varchar,
  	"button_label" varchar DEFAULT 'Give this amount',
  	"button_link_type" "enum__pages_v_blocks_gift_impact_button_link_type" DEFAULT 'reference',
  	"button_link_url" varchar,
  	"button_link_new_tab" boolean DEFAULT false,
  	"note" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_rich_text_content" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"content" jsonb,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_contact_section" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"eyebrow" varchar DEFAULT 'Get in touch',
  	"title" varchar DEFAULT 'We would love to hear from you.',
  	"description" varchar,
  	"form_id" integer,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_hero_type" "enum__pages_v_version_hero_type" DEFAULT 'lowImpact',
  	"version_hero_background_image_id" integer,
  	"version_hero_title" varchar,
  	"version_hero_high_impact_title" jsonb,
  	"version_hero_logo_image_id" integer,
  	"version_hero_subtitle" varchar,
  	"version_hero_primary_button_label" varchar DEFAULT 'Give Today',
  	"version_hero_primary_button_type" "enum__pages_v_version_hero_primary_button_type" DEFAULT 'reference',
  	"version_hero_primary_button_url" varchar,
  	"version_hero_primary_button_new_tab" boolean DEFAULT false,
  	"version_hero_secondary_button_label" varchar DEFAULT 'Learn More',
  	"version_hero_secondary_button_type" "enum__pages_v_version_hero_secondary_button_type" DEFAULT 'reference',
  	"version_hero_secondary_button_url" varchar,
  	"version_hero_secondary_button_new_tab" boolean DEFAULT false,
  	"version_hero_enable_c_t_a" boolean DEFAULT false,
  	"version_hero_cta_label" varchar DEFAULT 'Give Today',
  	"version_hero_cta_page_id" integer,
  	"version_meta_title" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_description" varchar,
  	"version_published_at" timestamp(3) with time zone,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__pages_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar,
  	"caption" jsonb,
  	"folder_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_square_url" varchar,
  	"sizes_square_width" numeric,
  	"sizes_square_height" numeric,
  	"sizes_square_mime_type" varchar,
  	"sizes_square_filesize" numeric,
  	"sizes_square_filename" varchar,
  	"sizes_small_url" varchar,
  	"sizes_small_width" numeric,
  	"sizes_small_height" numeric,
  	"sizes_small_mime_type" varchar,
  	"sizes_small_filesize" numeric,
  	"sizes_small_filename" varchar,
  	"sizes_medium_url" varchar,
  	"sizes_medium_width" numeric,
  	"sizes_medium_height" numeric,
  	"sizes_medium_mime_type" varchar,
  	"sizes_medium_filesize" numeric,
  	"sizes_medium_filename" varchar,
  	"sizes_large_url" varchar,
  	"sizes_large_width" numeric,
  	"sizes_large_height" numeric,
  	"sizes_large_mime_type" varchar,
  	"sizes_large_filesize" numeric,
  	"sizes_large_filename" varchar,
  	"sizes_xlarge_url" varchar,
  	"sizes_xlarge_width" numeric,
  	"sizes_xlarge_height" numeric,
  	"sizes_xlarge_mime_type" varchar,
  	"sizes_xlarge_filesize" numeric,
  	"sizes_xlarge_filename" varchar,
  	"sizes_og_url" varchar,
  	"sizes_og_width" numeric,
  	"sizes_og_height" numeric,
  	"sizes_og_mime_type" varchar,
  	"sizes_og_filesize" numeric,
  	"sizes_og_filename" varchar
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"role" "enum_users_role" DEFAULT 'editor' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"opportunity_type" "enum_jobs_opportunity_type" DEFAULT 'paid',
  	"commitment" varchar,
  	"location" varchar,
  	"summary" varchar,
  	"description" jsonb,
  	"application_form_id" integer,
  	"application_email" varchar,
  	"priority" "enum_jobs_priority" DEFAULT 'normal',
  	"is_open" boolean DEFAULT true,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_jobs_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_jobs_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_opportunity_type" "enum__jobs_v_version_opportunity_type" DEFAULT 'paid',
  	"version_commitment" varchar,
  	"version_location" varchar,
  	"version_summary" varchar,
  	"version_description" jsonb,
  	"version_application_form_id" integer,
  	"version_application_email" varchar,
  	"version_priority" "enum__jobs_v_version_priority" DEFAULT 'normal',
  	"version_is_open" boolean DEFAULT true,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__jobs_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "events" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"summary" varchar,
  	"image_id" integer,
  	"description" jsonb,
  	"starts_at" timestamp(3) with time zone,
  	"ends_at" timestamp(3) with time zone,
  	"location_name" varchar,
  	"address" varchar,
  	"event_status" "enum_events_event_status" DEFAULT 'scheduled',
  	"registration_form_id" integer,
  	"registration_open" boolean DEFAULT true,
  	"registration_closes_at" timestamp(3) with time zone,
  	"generate_slug" boolean DEFAULT true,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_events_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_events_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_summary" varchar,
  	"version_image_id" integer,
  	"version_description" jsonb,
  	"version_starts_at" timestamp(3) with time zone,
  	"version_ends_at" timestamp(3) with time zone,
  	"version_location_name" varchar,
  	"version_address" varchar,
  	"version_event_status" "enum__events_v_version_event_status" DEFAULT 'scheduled',
  	"version_registration_form_id" integer,
  	"version_registration_open" boolean DEFAULT true,
  	"version_registration_closes_at" timestamp(3) with time zone,
  	"version_generate_slug" boolean DEFAULT true,
  	"version_slug" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__events_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "team_members" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"position" varchar,
  	"group" "enum_team_members_group",
  	"credentials" varchar,
  	"photo_id" integer,
  	"introduction" varchar,
  	"biography" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_team_members_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_team_members_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_name" varchar,
  	"version_position" varchar,
  	"version_group" "enum__team_members_v_version_group",
  	"version_credentials" varchar,
  	"version_photo_id" integer,
  	"version_introduction" varchar,
  	"version_biography" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__team_members_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "testimonies" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"topic" varchar,
  	"quote" varchar,
  	"attribution" varchar DEFAULT 'Anonymous',
  	"story" varchar,
  	"photo_id" integer,
  	"youtube_u_r_l" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_testimonies_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_testimonies_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_topic" varchar,
  	"version_quote" varchar,
  	"version_attribution" varchar DEFAULT 'Anonymous',
  	"version_story" varchar,
  	"version_photo_id" integer,
  	"version_youtube_u_r_l" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__testimonies_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "popups" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"internal_name" varchar,
  	"target_page_id" integer,
  	"title" varchar,
  	"description" varchar,
  	"image_id" integer,
  	"form_id" integer,
  	"delay_seconds" numeric DEFAULT 30,
  	"repeat_days" numeric DEFAULT 30,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_popups_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_popups_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_internal_name" varchar,
  	"version_target_page_id" integer,
  	"version_title" varchar,
  	"version_description" varchar,
  	"version_image_id" integer,
  	"version_form_id" integer,
  	"version_delay_seconds" numeric DEFAULT 30,
  	"version_repeat_days" numeric DEFAULT 30,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__popups_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean
  );
  
  CREATE TABLE "redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar NOT NULL,
  	"to_type" "enum_redirects_to_type" DEFAULT 'reference',
  	"to_url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "redirects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer
  );
  
  CREATE TABLE "forms_blocks_checkbox" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"default_value" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_country" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_email" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_message" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"message" jsonb,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_number" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"default_value" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_select_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "forms_blocks_select" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"default_value" varchar,
  	"placeholder" varchar,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_state" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"default_value" varchar,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_blocks_textarea" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"label" varchar,
  	"width" numeric,
  	"default_value" varchar,
  	"required" boolean,
  	"block_name" varchar
  );
  
  CREATE TABLE "forms_emails" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"email_to" varchar,
  	"cc" varchar,
  	"bcc" varchar,
  	"reply_to" varchar,
  	"email_from" varchar,
  	"subject" varchar DEFAULT 'You''ve received a new message.' NOT NULL,
  	"message" jsonb
  );
  
  CREATE TABLE "forms" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"submit_button_label" varchar,
  	"confirmation_type" "enum_forms_confirmation_type" DEFAULT 'message',
  	"confirmation_message" jsonb,
  	"redirect_url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "form_submissions_submission_data" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"field" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "form_submissions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"form_id" integer NOT NULL,
  	"job_id" integer,
  	"job_title" varchar,
  	"event_id" integer,
  	"event_title" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_jobs_log" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"executed_at" timestamp(3) with time zone NOT NULL,
  	"completed_at" timestamp(3) with time zone NOT NULL,
  	"task_slug" "enum_payload_jobs_log_task_slug" NOT NULL,
  	"task_i_d" varchar NOT NULL,
  	"input" jsonb,
  	"output" jsonb,
  	"state" "enum_payload_jobs_log_state" NOT NULL,
  	"error" jsonb
  );
  
  CREATE TABLE "payload_jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"input" jsonb,
  	"completed_at" timestamp(3) with time zone,
  	"total_tried" numeric DEFAULT 0,
  	"has_error" boolean DEFAULT false,
  	"error" jsonb,
  	"task_slug" "enum_payload_jobs_task_slug",
  	"queue" varchar DEFAULT 'default',
  	"wait_until" timestamp(3) with time zone,
  	"processing" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_folders_folder_type" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_payload_folders_folder_type",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload_folders" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"folder_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer,
  	"media_id" integer,
  	"users_id" integer,
  	"jobs_id" integer,
  	"events_id" integer,
  	"team_members_id" integer,
  	"testimonies_id" integer,
  	"popups_id" integer,
  	"redirects_id" integer,
  	"forms_id" integer,
  	"form_submissions_id" integer,
  	"payload_folders_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "header_nav_items_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_header_nav_items_links_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar
  );
  
  CREATE TABLE "header_nav_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_header_nav_items_type" DEFAULT 'link' NOT NULL,
  	"link_type" "enum_header_nav_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar,
  	"label" varchar
  );
  
  CREATE TABLE "header" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"featured_page_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "header_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer
  );
  
  CREATE TABLE "footer_nav_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"link_type" "enum_footer_nav_items_link_type" DEFAULT 'reference',
  	"link_new_tab" boolean,
  	"link_url" varchar,
  	"link_label" varchar NOT NULL
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"description" varchar DEFAULT 'Supporting mothers with compassion, practical care, and a community that walks beside them.',
  	"newsletter_title" varchar DEFAULT 'Stay close to the good.',
  	"newsletter_description" varchar DEFAULT 'Receive stories, updates, and opportunities to make a difference.',
  	"newsletter_information" varchar DEFAULT 'Sign up for email updates from Mulier Care. You can unsubscribe from future newsletters at any time.',
  	"newsletter_form_id" integer,
  	"contact_page_id" integer,
  	"privacy_page_id" integer,
  	"terms_page_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"pages_id" integer
  );
  
  CREATE TABLE "site_settings_contact_hours" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"days" varchar NOT NULL,
  	"hours" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_site_settings_social_links_platform" NOT NULL,
  	"label" varchar NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site_name" varchar DEFAULT 'Mulier Care' NOT NULL,
  	"logo_id" integer NOT NULL,
  	"admin_logo_id" integer,
  	"favicon_id" integer,
  	"contact_email" varchar,
  	"contact_phone" varchar,
  	"contact_hours_note" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "pages_blocks_content_groups" ADD CONSTRAINT "pages_blocks_content_groups_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_content_groups" ADD CONSTRAINT "pages_blocks_content_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_content" ADD CONSTRAINT "pages_blocks_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_accordion_gallery_options" ADD CONSTRAINT "pages_blocks_accordion_gallery_options_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_accordion_gallery_options" ADD CONSTRAINT "pages_blocks_accordion_gallery_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_accordion_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_accordion_gallery" ADD CONSTRAINT "pages_blocks_accordion_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_row_stats" ADD CONSTRAINT "pages_blocks_stats_row_stats_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_row_stats" ADD CONSTRAINT "pages_blocks_stats_row_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stats_row"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_stats_row" ADD CONSTRAINT "pages_blocks_stats_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_job_listings" ADD CONSTRAINT "pages_blocks_job_listings_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_questions" ADD CONSTRAINT "pages_blocks_faq_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq" ADD CONSTRAINT "pages_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_form_block" ADD CONSTRAINT "pages_blocks_form_block_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_form_block" ADD CONSTRAINT "pages_blocks_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_event_listings" ADD CONSTRAINT "pages_blocks_event_listings_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_mission_statement" ADD CONSTRAINT "pages_blocks_mission_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_giving_directory_monetary_steps" ADD CONSTRAINT "pages_blocks_giving_directory_monetary_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_giving_directory_monetary"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_giving_directory_monetary" ADD CONSTRAINT "pages_blocks_giving_directory_monetary_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_giving_directory_monetary" ADD CONSTRAINT "pages_blocks_giving_directory_monetary_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_giving_directory"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_giving_directory_goods_steps" ADD CONSTRAINT "pages_blocks_giving_directory_goods_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_giving_directory_goods"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_giving_directory_goods" ADD CONSTRAINT "pages_blocks_giving_directory_goods_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_giving_directory_goods" ADD CONSTRAINT "pages_blocks_giving_directory_goods_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_giving_directory"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_giving_directory" ADD CONSTRAINT "pages_blocks_giving_directory_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "t_videos_testimonies" ADD CONSTRAINT "t_videos_testimonies_testimony_id_testimonies_id_fk" FOREIGN KEY ("testimony_id") REFERENCES "public"."testimonies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "t_videos_testimonies" ADD CONSTRAINT "t_videos_testimonies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."t_videos"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "t_videos" ADD CONSTRAINT "t_videos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "t_highlights_testimonies" ADD CONSTRAINT "t_highlights_testimonies_testimony_id_testimonies_id_fk" FOREIGN KEY ("testimony_id") REFERENCES "public"."testimonies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "t_highlights_testimonies" ADD CONSTRAINT "t_highlights_testimonies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."t_highlights"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "t_highlights" ADD CONSTRAINT "t_highlights_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "t_grid_testimonies" ADD CONSTRAINT "t_grid_testimonies_testimony_id_testimonies_id_fk" FOREIGN KEY ("testimony_id") REFERENCES "public"."testimonies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "t_grid_testimonies" ADD CONSTRAINT "t_grid_testimonies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."t_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "t_grid" ADD CONSTRAINT "t_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_quote" ADD CONSTRAINT "pages_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team_high_members" ADD CONSTRAINT "team_high_members_member_id_team_members_id_fk" FOREIGN KEY ("member_id") REFERENCES "public"."team_members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "team_high_members" ADD CONSTRAINT "team_high_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."team_high"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team_high" ADD CONSTRAINT "team_high_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team_medium_members" ADD CONSTRAINT "team_medium_members_member_id_team_members_id_fk" FOREIGN KEY ("member_id") REFERENCES "public"."team_members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "team_medium_members" ADD CONSTRAINT "team_medium_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."team_medium"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team_medium" ADD CONSTRAINT "team_medium_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team_low_members" ADD CONSTRAINT "team_low_members_member_id_team_members_id_fk" FOREIGN KEY ("member_id") REFERENCES "public"."team_members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "team_low_members" ADD CONSTRAINT "team_low_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."team_low"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "team_low" ADD CONSTRAINT "team_low_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta" ADD CONSTRAINT "pages_blocks_cta_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_cta" ADD CONSTRAINT "pages_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gift_impact_gift_options" ADD CONSTRAINT "pages_blocks_gift_impact_gift_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_gift_impact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_gift_impact" ADD CONSTRAINT "pages_blocks_gift_impact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text_content" ADD CONSTRAINT "pages_blocks_rich_text_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_section" ADD CONSTRAINT "pages_blocks_contact_section_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_contact_section" ADD CONSTRAINT "pages_blocks_contact_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_hero_background_image_id_media_id_fk" FOREIGN KEY ("hero_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_hero_logo_image_id_media_id_fk" FOREIGN KEY ("hero_logo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_hero_cta_page_id_pages_id_fk" FOREIGN KEY ("hero_cta_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages" ADD CONSTRAINT "pages_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_content_groups" ADD CONSTRAINT "_pages_v_blocks_content_groups_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_content_groups" ADD CONSTRAINT "_pages_v_blocks_content_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_content"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_content" ADD CONSTRAINT "_pages_v_blocks_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_accordion_gallery_options" ADD CONSTRAINT "_pages_v_blocks_accordion_gallery_options_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_accordion_gallery_options" ADD CONSTRAINT "_pages_v_blocks_accordion_gallery_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_accordion_gallery"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_accordion_gallery" ADD CONSTRAINT "_pages_v_blocks_accordion_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_row_stats" ADD CONSTRAINT "_pages_v_blocks_stats_row_stats_icon_id_media_id_fk" FOREIGN KEY ("icon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_row_stats" ADD CONSTRAINT "_pages_v_blocks_stats_row_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_stats_row"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_stats_row" ADD CONSTRAINT "_pages_v_blocks_stats_row_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_job_listings" ADD CONSTRAINT "_pages_v_blocks_job_listings_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_questions" ADD CONSTRAINT "_pages_v_blocks_faq_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq" ADD CONSTRAINT "_pages_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form_block" ADD CONSTRAINT "_pages_v_blocks_form_block_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_form_block" ADD CONSTRAINT "_pages_v_blocks_form_block_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_event_listings" ADD CONSTRAINT "_pages_v_blocks_event_listings_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_mission_statement" ADD CONSTRAINT "_pages_v_blocks_mission_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_giving_directory_monetary_steps" ADD CONSTRAINT "_pages_v_blocks_giving_directory_monetary_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_giving_directory_monetary"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_giving_directory_monetary" ADD CONSTRAINT "_pages_v_blocks_giving_directory_monetary_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_giving_directory_monetary" ADD CONSTRAINT "_pages_v_blocks_giving_directory_monetary_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_giving_directory"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_giving_directory_goods_steps" ADD CONSTRAINT "_pages_v_blocks_giving_directory_goods_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_giving_directory_goods"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_giving_directory_goods" ADD CONSTRAINT "_pages_v_blocks_giving_directory_goods_page_id_pages_id_fk" FOREIGN KEY ("page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_giving_directory_goods" ADD CONSTRAINT "_pages_v_blocks_giving_directory_goods_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_giving_directory"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_giving_directory" ADD CONSTRAINT "_pages_v_blocks_giving_directory_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_t_videos_v_testimonies" ADD CONSTRAINT "_t_videos_v_testimonies_testimony_id_testimonies_id_fk" FOREIGN KEY ("testimony_id") REFERENCES "public"."testimonies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_t_videos_v_testimonies" ADD CONSTRAINT "_t_videos_v_testimonies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_t_videos_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_t_videos_v" ADD CONSTRAINT "_t_videos_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_t_highlights_v_testimonies" ADD CONSTRAINT "_t_highlights_v_testimonies_testimony_id_testimonies_id_fk" FOREIGN KEY ("testimony_id") REFERENCES "public"."testimonies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_t_highlights_v_testimonies" ADD CONSTRAINT "_t_highlights_v_testimonies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_t_highlights_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_t_highlights_v" ADD CONSTRAINT "_t_highlights_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_t_grid_v_testimonies" ADD CONSTRAINT "_t_grid_v_testimonies_testimony_id_testimonies_id_fk" FOREIGN KEY ("testimony_id") REFERENCES "public"."testimonies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_t_grid_v_testimonies" ADD CONSTRAINT "_t_grid_v_testimonies_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_t_grid_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_t_grid_v" ADD CONSTRAINT "_t_grid_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_quote" ADD CONSTRAINT "_pages_v_blocks_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_team_high_v_members" ADD CONSTRAINT "_team_high_v_members_member_id_team_members_id_fk" FOREIGN KEY ("member_id") REFERENCES "public"."team_members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_team_high_v_members" ADD CONSTRAINT "_team_high_v_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_team_high_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_team_high_v" ADD CONSTRAINT "_team_high_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_team_medium_v_members" ADD CONSTRAINT "_team_medium_v_members_member_id_team_members_id_fk" FOREIGN KEY ("member_id") REFERENCES "public"."team_members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_team_medium_v_members" ADD CONSTRAINT "_team_medium_v_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_team_medium_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_team_medium_v" ADD CONSTRAINT "_team_medium_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_team_low_v_members" ADD CONSTRAINT "_team_low_v_members_member_id_team_members_id_fk" FOREIGN KEY ("member_id") REFERENCES "public"."team_members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_team_low_v_members" ADD CONSTRAINT "_team_low_v_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_team_low_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_team_low_v" ADD CONSTRAINT "_team_low_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta" ADD CONSTRAINT "_pages_v_blocks_cta_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_cta" ADD CONSTRAINT "_pages_v_blocks_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gift_impact_gift_options" ADD CONSTRAINT "_pages_v_blocks_gift_impact_gift_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_gift_impact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_gift_impact" ADD CONSTRAINT "_pages_v_blocks_gift_impact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_text_content" ADD CONSTRAINT "_pages_v_blocks_rich_text_content_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_section" ADD CONSTRAINT "_pages_v_blocks_contact_section_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_contact_section" ADD CONSTRAINT "_pages_v_blocks_contact_section_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_parent_id_pages_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_hero_background_image_id_media_id_fk" FOREIGN KEY ("version_hero_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_hero_logo_image_id_media_id_fk" FOREIGN KEY ("version_hero_logo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_hero_cta_page_id_pages_id_fk" FOREIGN KEY ("version_hero_cta_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v" ADD CONSTRAINT "_pages_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media" ADD CONSTRAINT "media_folder_id_payload_folders_id_fk" FOREIGN KEY ("folder_id") REFERENCES "public"."payload_folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "jobs" ADD CONSTRAINT "jobs_application_form_id_forms_id_fk" FOREIGN KEY ("application_form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_jobs_v" ADD CONSTRAINT "_jobs_v_parent_id_jobs_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."jobs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_jobs_v" ADD CONSTRAINT "_jobs_v_version_application_form_id_forms_id_fk" FOREIGN KEY ("version_application_form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "events" ADD CONSTRAINT "events_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "events" ADD CONSTRAINT "events_registration_form_id_forms_id_fk" FOREIGN KEY ("registration_form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_parent_id_events_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_version_registration_form_id_forms_id_fk" FOREIGN KEY ("version_registration_form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "team_members" ADD CONSTRAINT "team_members_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_team_members_v" ADD CONSTRAINT "_team_members_v_parent_id_team_members_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."team_members"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_team_members_v" ADD CONSTRAINT "_team_members_v_version_photo_id_media_id_fk" FOREIGN KEY ("version_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "testimonies" ADD CONSTRAINT "testimonies_photo_id_media_id_fk" FOREIGN KEY ("photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_testimonies_v" ADD CONSTRAINT "_testimonies_v_parent_id_testimonies_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."testimonies"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_testimonies_v" ADD CONSTRAINT "_testimonies_v_version_photo_id_media_id_fk" FOREIGN KEY ("version_photo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "popups" ADD CONSTRAINT "popups_target_page_id_pages_id_fk" FOREIGN KEY ("target_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "popups" ADD CONSTRAINT "popups_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "popups" ADD CONSTRAINT "popups_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_popups_v" ADD CONSTRAINT "_popups_v_parent_id_popups_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."popups"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_popups_v" ADD CONSTRAINT "_popups_v_version_target_page_id_pages_id_fk" FOREIGN KEY ("version_target_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_popups_v" ADD CONSTRAINT "_popups_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_popups_v" ADD CONSTRAINT "_popups_v_version_form_id_forms_id_fk" FOREIGN KEY ("version_form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_checkbox" ADD CONSTRAINT "forms_blocks_checkbox_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_country" ADD CONSTRAINT "forms_blocks_country_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_email" ADD CONSTRAINT "forms_blocks_email_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_message" ADD CONSTRAINT "forms_blocks_message_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_number" ADD CONSTRAINT "forms_blocks_number_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_select_options" ADD CONSTRAINT "forms_blocks_select_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms_blocks_select"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_select" ADD CONSTRAINT "forms_blocks_select_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_state" ADD CONSTRAINT "forms_blocks_state_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_text" ADD CONSTRAINT "forms_blocks_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_blocks_textarea" ADD CONSTRAINT "forms_blocks_textarea_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_emails" ADD CONSTRAINT "forms_emails_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions_submission_data" ADD CONSTRAINT "form_submissions_submission_data_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions" ADD CONSTRAINT "form_submissions_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "form_submissions" ADD CONSTRAINT "form_submissions_job_id_jobs_id_fk" FOREIGN KEY ("job_id") REFERENCES "public"."jobs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "form_submissions" ADD CONSTRAINT "form_submissions_event_id_events_id_fk" FOREIGN KEY ("event_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_folders_folder_type" ADD CONSTRAINT "payload_folders_folder_type_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_folders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_folders" ADD CONSTRAINT "payload_folders_folder_id_payload_folders_id_fk" FOREIGN KEY ("folder_id") REFERENCES "public"."payload_folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_jobs_fk" FOREIGN KEY ("jobs_id") REFERENCES "public"."jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_team_members_fk" FOREIGN KEY ("team_members_id") REFERENCES "public"."team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testimonies_fk" FOREIGN KEY ("testimonies_id") REFERENCES "public"."testimonies"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_popups_fk" FOREIGN KEY ("popups_id") REFERENCES "public"."popups"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_forms_fk" FOREIGN KEY ("forms_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_form_submissions_fk" FOREIGN KEY ("form_submissions_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_payload_folders_fk" FOREIGN KEY ("payload_folders_id") REFERENCES "public"."payload_folders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items_links" ADD CONSTRAINT "header_nav_items_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_items" ADD CONSTRAINT "header_nav_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header" ADD CONSTRAINT "header_featured_page_id_pages_id_fk" FOREIGN KEY ("featured_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_rels" ADD CONSTRAINT "header_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_nav_items" ADD CONSTRAINT "footer_nav_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer" ADD CONSTRAINT "footer_newsletter_form_id_forms_id_fk" FOREIGN KEY ("newsletter_form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer" ADD CONSTRAINT "footer_contact_page_id_pages_id_fk" FOREIGN KEY ("contact_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer" ADD CONSTRAINT "footer_privacy_page_id_pages_id_fk" FOREIGN KEY ("privacy_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer" ADD CONSTRAINT "footer_terms_page_id_pages_id_fk" FOREIGN KEY ("terms_page_id") REFERENCES "public"."pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_rels" ADD CONSTRAINT "footer_rels_pages_fk" FOREIGN KEY ("pages_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_contact_hours" ADD CONSTRAINT "site_settings_contact_hours_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_social_links" ADD CONSTRAINT "site_settings_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_admin_logo_id_media_id_fk" FOREIGN KEY ("admin_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_favicon_id_media_id_fk" FOREIGN KEY ("favicon_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "pages_blocks_content_groups_order_idx" ON "pages_blocks_content_groups" USING btree ("_order");
  CREATE INDEX "pages_blocks_content_groups_parent_id_idx" ON "pages_blocks_content_groups" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_content_groups_image_idx" ON "pages_blocks_content_groups" USING btree ("image_id");
  CREATE INDEX "pages_blocks_content_order_idx" ON "pages_blocks_content" USING btree ("_order");
  CREATE INDEX "pages_blocks_content_parent_id_idx" ON "pages_blocks_content" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_content_path_idx" ON "pages_blocks_content" USING btree ("_path");
  CREATE INDEX "pages_blocks_accordion_gallery_options_order_idx" ON "pages_blocks_accordion_gallery_options" USING btree ("_order");
  CREATE INDEX "pages_blocks_accordion_gallery_options_parent_id_idx" ON "pages_blocks_accordion_gallery_options" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_accordion_gallery_options_image_idx" ON "pages_blocks_accordion_gallery_options" USING btree ("image_id");
  CREATE INDEX "pages_blocks_accordion_gallery_order_idx" ON "pages_blocks_accordion_gallery" USING btree ("_order");
  CREATE INDEX "pages_blocks_accordion_gallery_parent_id_idx" ON "pages_blocks_accordion_gallery" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_accordion_gallery_path_idx" ON "pages_blocks_accordion_gallery" USING btree ("_path");
  CREATE INDEX "pages_blocks_stats_row_stats_order_idx" ON "pages_blocks_stats_row_stats" USING btree ("_order");
  CREATE INDEX "pages_blocks_stats_row_stats_parent_id_idx" ON "pages_blocks_stats_row_stats" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stats_row_stats_icon_idx" ON "pages_blocks_stats_row_stats" USING btree ("icon_id");
  CREATE INDEX "pages_blocks_stats_row_order_idx" ON "pages_blocks_stats_row" USING btree ("_order");
  CREATE INDEX "pages_blocks_stats_row_parent_id_idx" ON "pages_blocks_stats_row" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_stats_row_path_idx" ON "pages_blocks_stats_row" USING btree ("_path");
  CREATE INDEX "pages_blocks_job_listings_order_idx" ON "pages_blocks_job_listings" USING btree ("_order");
  CREATE INDEX "pages_blocks_job_listings_parent_id_idx" ON "pages_blocks_job_listings" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_job_listings_path_idx" ON "pages_blocks_job_listings" USING btree ("_path");
  CREATE INDEX "pages_blocks_faq_questions_order_idx" ON "pages_blocks_faq_questions" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_questions_parent_id_idx" ON "pages_blocks_faq_questions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_order_idx" ON "pages_blocks_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_parent_id_idx" ON "pages_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_path_idx" ON "pages_blocks_faq" USING btree ("_path");
  CREATE INDEX "pages_blocks_form_block_order_idx" ON "pages_blocks_form_block" USING btree ("_order");
  CREATE INDEX "pages_blocks_form_block_parent_id_idx" ON "pages_blocks_form_block" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_form_block_path_idx" ON "pages_blocks_form_block" USING btree ("_path");
  CREATE INDEX "pages_blocks_form_block_form_idx" ON "pages_blocks_form_block" USING btree ("form_id");
  CREATE INDEX "pages_blocks_event_listings_order_idx" ON "pages_blocks_event_listings" USING btree ("_order");
  CREATE INDEX "pages_blocks_event_listings_parent_id_idx" ON "pages_blocks_event_listings" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_event_listings_path_idx" ON "pages_blocks_event_listings" USING btree ("_path");
  CREATE INDEX "pages_blocks_mission_statement_order_idx" ON "pages_blocks_mission_statement" USING btree ("_order");
  CREATE INDEX "pages_blocks_mission_statement_parent_id_idx" ON "pages_blocks_mission_statement" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_mission_statement_path_idx" ON "pages_blocks_mission_statement" USING btree ("_path");
  CREATE INDEX "pages_blocks_giving_directory_monetary_steps_order_idx" ON "pages_blocks_giving_directory_monetary_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_giving_directory_monetary_steps_parent_id_idx" ON "pages_blocks_giving_directory_monetary_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_giving_directory_monetary_order_idx" ON "pages_blocks_giving_directory_monetary" USING btree ("_order");
  CREATE INDEX "pages_blocks_giving_directory_monetary_parent_id_idx" ON "pages_blocks_giving_directory_monetary" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_giving_directory_monetary_page_idx" ON "pages_blocks_giving_directory_monetary" USING btree ("page_id");
  CREATE INDEX "pages_blocks_giving_directory_goods_steps_order_idx" ON "pages_blocks_giving_directory_goods_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_giving_directory_goods_steps_parent_id_idx" ON "pages_blocks_giving_directory_goods_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_giving_directory_goods_order_idx" ON "pages_blocks_giving_directory_goods" USING btree ("_order");
  CREATE INDEX "pages_blocks_giving_directory_goods_parent_id_idx" ON "pages_blocks_giving_directory_goods" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_giving_directory_goods_page_idx" ON "pages_blocks_giving_directory_goods" USING btree ("page_id");
  CREATE INDEX "pages_blocks_giving_directory_order_idx" ON "pages_blocks_giving_directory" USING btree ("_order");
  CREATE INDEX "pages_blocks_giving_directory_parent_id_idx" ON "pages_blocks_giving_directory" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_giving_directory_path_idx" ON "pages_blocks_giving_directory" USING btree ("_path");
  CREATE INDEX "t_videos_testimonies_order_idx" ON "t_videos_testimonies" USING btree ("_order");
  CREATE INDEX "t_videos_testimonies_parent_id_idx" ON "t_videos_testimonies" USING btree ("_parent_id");
  CREATE INDEX "t_videos_testimonies_testimony_idx" ON "t_videos_testimonies" USING btree ("testimony_id");
  CREATE INDEX "t_videos_order_idx" ON "t_videos" USING btree ("_order");
  CREATE INDEX "t_videos_parent_id_idx" ON "t_videos" USING btree ("_parent_id");
  CREATE INDEX "t_videos_path_idx" ON "t_videos" USING btree ("_path");
  CREATE INDEX "t_highlights_testimonies_order_idx" ON "t_highlights_testimonies" USING btree ("_order");
  CREATE INDEX "t_highlights_testimonies_parent_id_idx" ON "t_highlights_testimonies" USING btree ("_parent_id");
  CREATE INDEX "t_highlights_testimonies_testimony_idx" ON "t_highlights_testimonies" USING btree ("testimony_id");
  CREATE INDEX "t_highlights_order_idx" ON "t_highlights" USING btree ("_order");
  CREATE INDEX "t_highlights_parent_id_idx" ON "t_highlights" USING btree ("_parent_id");
  CREATE INDEX "t_highlights_path_idx" ON "t_highlights" USING btree ("_path");
  CREATE INDEX "t_grid_testimonies_order_idx" ON "t_grid_testimonies" USING btree ("_order");
  CREATE INDEX "t_grid_testimonies_parent_id_idx" ON "t_grid_testimonies" USING btree ("_parent_id");
  CREATE INDEX "t_grid_testimonies_testimony_idx" ON "t_grid_testimonies" USING btree ("testimony_id");
  CREATE INDEX "t_grid_order_idx" ON "t_grid" USING btree ("_order");
  CREATE INDEX "t_grid_parent_id_idx" ON "t_grid" USING btree ("_parent_id");
  CREATE INDEX "t_grid_path_idx" ON "t_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_quote_order_idx" ON "pages_blocks_quote" USING btree ("_order");
  CREATE INDEX "pages_blocks_quote_parent_id_idx" ON "pages_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_quote_path_idx" ON "pages_blocks_quote" USING btree ("_path");
  CREATE INDEX "team_high_members_order_idx" ON "team_high_members" USING btree ("_order");
  CREATE INDEX "team_high_members_parent_id_idx" ON "team_high_members" USING btree ("_parent_id");
  CREATE INDEX "team_high_members_member_idx" ON "team_high_members" USING btree ("member_id");
  CREATE INDEX "team_high_order_idx" ON "team_high" USING btree ("_order");
  CREATE INDEX "team_high_parent_id_idx" ON "team_high" USING btree ("_parent_id");
  CREATE INDEX "team_high_path_idx" ON "team_high" USING btree ("_path");
  CREATE INDEX "team_medium_members_order_idx" ON "team_medium_members" USING btree ("_order");
  CREATE INDEX "team_medium_members_parent_id_idx" ON "team_medium_members" USING btree ("_parent_id");
  CREATE INDEX "team_medium_members_member_idx" ON "team_medium_members" USING btree ("member_id");
  CREATE INDEX "team_medium_order_idx" ON "team_medium" USING btree ("_order");
  CREATE INDEX "team_medium_parent_id_idx" ON "team_medium" USING btree ("_parent_id");
  CREATE INDEX "team_medium_path_idx" ON "team_medium" USING btree ("_path");
  CREATE INDEX "team_low_members_order_idx" ON "team_low_members" USING btree ("_order");
  CREATE INDEX "team_low_members_parent_id_idx" ON "team_low_members" USING btree ("_parent_id");
  CREATE INDEX "team_low_members_member_idx" ON "team_low_members" USING btree ("member_id");
  CREATE INDEX "team_low_order_idx" ON "team_low" USING btree ("_order");
  CREATE INDEX "team_low_parent_id_idx" ON "team_low" USING btree ("_parent_id");
  CREATE INDEX "team_low_path_idx" ON "team_low" USING btree ("_path");
  CREATE INDEX "pages_blocks_cta_order_idx" ON "pages_blocks_cta" USING btree ("_order");
  CREATE INDEX "pages_blocks_cta_parent_id_idx" ON "pages_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_cta_path_idx" ON "pages_blocks_cta" USING btree ("_path");
  CREATE INDEX "pages_blocks_cta_image_idx" ON "pages_blocks_cta" USING btree ("image_id");
  CREATE INDEX "pages_blocks_gift_impact_gift_options_order_idx" ON "pages_blocks_gift_impact_gift_options" USING btree ("_order");
  CREATE INDEX "pages_blocks_gift_impact_gift_options_parent_id_idx" ON "pages_blocks_gift_impact_gift_options" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gift_impact_order_idx" ON "pages_blocks_gift_impact" USING btree ("_order");
  CREATE INDEX "pages_blocks_gift_impact_parent_id_idx" ON "pages_blocks_gift_impact" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_gift_impact_path_idx" ON "pages_blocks_gift_impact" USING btree ("_path");
  CREATE INDEX "pages_blocks_rich_text_content_order_idx" ON "pages_blocks_rich_text_content" USING btree ("_order");
  CREATE INDEX "pages_blocks_rich_text_content_parent_id_idx" ON "pages_blocks_rich_text_content" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_text_content_path_idx" ON "pages_blocks_rich_text_content" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_section_order_idx" ON "pages_blocks_contact_section" USING btree ("_order");
  CREATE INDEX "pages_blocks_contact_section_parent_id_idx" ON "pages_blocks_contact_section" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_contact_section_path_idx" ON "pages_blocks_contact_section" USING btree ("_path");
  CREATE INDEX "pages_blocks_contact_section_form_idx" ON "pages_blocks_contact_section" USING btree ("form_id");
  CREATE INDEX "pages_hero_hero_background_image_idx" ON "pages" USING btree ("hero_background_image_id");
  CREATE INDEX "pages_hero_hero_logo_image_idx" ON "pages" USING btree ("hero_logo_image_id");
  CREATE INDEX "pages_hero_cta_hero_cta_page_idx" ON "pages" USING btree ("hero_cta_page_id");
  CREATE INDEX "pages_meta_meta_image_idx" ON "pages" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  CREATE INDEX "pages_updated_at_idx" ON "pages" USING btree ("updated_at");
  CREATE INDEX "pages_created_at_idx" ON "pages" USING btree ("created_at");
  CREATE INDEX "pages__status_idx" ON "pages" USING btree ("_status");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_pages_id_idx" ON "pages_rels" USING btree ("pages_id");
  CREATE INDEX "_pages_v_blocks_content_groups_order_idx" ON "_pages_v_blocks_content_groups" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_content_groups_parent_id_idx" ON "_pages_v_blocks_content_groups" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_content_groups_image_idx" ON "_pages_v_blocks_content_groups" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_content_order_idx" ON "_pages_v_blocks_content" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_content_parent_id_idx" ON "_pages_v_blocks_content" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_content_path_idx" ON "_pages_v_blocks_content" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_accordion_gallery_options_order_idx" ON "_pages_v_blocks_accordion_gallery_options" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_accordion_gallery_options_parent_id_idx" ON "_pages_v_blocks_accordion_gallery_options" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_accordion_gallery_options_image_idx" ON "_pages_v_blocks_accordion_gallery_options" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_accordion_gallery_order_idx" ON "_pages_v_blocks_accordion_gallery" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_accordion_gallery_parent_id_idx" ON "_pages_v_blocks_accordion_gallery" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_accordion_gallery_path_idx" ON "_pages_v_blocks_accordion_gallery" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_stats_row_stats_order_idx" ON "_pages_v_blocks_stats_row_stats" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_stats_row_stats_parent_id_idx" ON "_pages_v_blocks_stats_row_stats" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_stats_row_stats_icon_idx" ON "_pages_v_blocks_stats_row_stats" USING btree ("icon_id");
  CREATE INDEX "_pages_v_blocks_stats_row_order_idx" ON "_pages_v_blocks_stats_row" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_stats_row_parent_id_idx" ON "_pages_v_blocks_stats_row" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_stats_row_path_idx" ON "_pages_v_blocks_stats_row" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_job_listings_order_idx" ON "_pages_v_blocks_job_listings" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_job_listings_parent_id_idx" ON "_pages_v_blocks_job_listings" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_job_listings_path_idx" ON "_pages_v_blocks_job_listings" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_faq_questions_order_idx" ON "_pages_v_blocks_faq_questions" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_questions_parent_id_idx" ON "_pages_v_blocks_faq_questions" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_order_idx" ON "_pages_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_parent_id_idx" ON "_pages_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_path_idx" ON "_pages_v_blocks_faq" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_form_block_order_idx" ON "_pages_v_blocks_form_block" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_form_block_parent_id_idx" ON "_pages_v_blocks_form_block" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_form_block_path_idx" ON "_pages_v_blocks_form_block" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_form_block_form_idx" ON "_pages_v_blocks_form_block" USING btree ("form_id");
  CREATE INDEX "_pages_v_blocks_event_listings_order_idx" ON "_pages_v_blocks_event_listings" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_event_listings_parent_id_idx" ON "_pages_v_blocks_event_listings" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_event_listings_path_idx" ON "_pages_v_blocks_event_listings" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_mission_statement_order_idx" ON "_pages_v_blocks_mission_statement" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_mission_statement_parent_id_idx" ON "_pages_v_blocks_mission_statement" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_mission_statement_path_idx" ON "_pages_v_blocks_mission_statement" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_giving_directory_monetary_steps_order_idx" ON "_pages_v_blocks_giving_directory_monetary_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_giving_directory_monetary_steps_parent_id_idx" ON "_pages_v_blocks_giving_directory_monetary_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_giving_directory_monetary_order_idx" ON "_pages_v_blocks_giving_directory_monetary" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_giving_directory_monetary_parent_id_idx" ON "_pages_v_blocks_giving_directory_monetary" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_giving_directory_monetary_page_idx" ON "_pages_v_blocks_giving_directory_monetary" USING btree ("page_id");
  CREATE INDEX "_pages_v_blocks_giving_directory_goods_steps_order_idx" ON "_pages_v_blocks_giving_directory_goods_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_giving_directory_goods_steps_parent_id_idx" ON "_pages_v_blocks_giving_directory_goods_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_giving_directory_goods_order_idx" ON "_pages_v_blocks_giving_directory_goods" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_giving_directory_goods_parent_id_idx" ON "_pages_v_blocks_giving_directory_goods" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_giving_directory_goods_page_idx" ON "_pages_v_blocks_giving_directory_goods" USING btree ("page_id");
  CREATE INDEX "_pages_v_blocks_giving_directory_order_idx" ON "_pages_v_blocks_giving_directory" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_giving_directory_parent_id_idx" ON "_pages_v_blocks_giving_directory" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_giving_directory_path_idx" ON "_pages_v_blocks_giving_directory" USING btree ("_path");
  CREATE INDEX "_t_videos_v_testimonies_order_idx" ON "_t_videos_v_testimonies" USING btree ("_order");
  CREATE INDEX "_t_videos_v_testimonies_parent_id_idx" ON "_t_videos_v_testimonies" USING btree ("_parent_id");
  CREATE INDEX "_t_videos_v_testimonies_testimony_idx" ON "_t_videos_v_testimonies" USING btree ("testimony_id");
  CREATE INDEX "_t_videos_v_order_idx" ON "_t_videos_v" USING btree ("_order");
  CREATE INDEX "_t_videos_v_parent_id_idx" ON "_t_videos_v" USING btree ("_parent_id");
  CREATE INDEX "_t_videos_v_path_idx" ON "_t_videos_v" USING btree ("_path");
  CREATE INDEX "_t_highlights_v_testimonies_order_idx" ON "_t_highlights_v_testimonies" USING btree ("_order");
  CREATE INDEX "_t_highlights_v_testimonies_parent_id_idx" ON "_t_highlights_v_testimonies" USING btree ("_parent_id");
  CREATE INDEX "_t_highlights_v_testimonies_testimony_idx" ON "_t_highlights_v_testimonies" USING btree ("testimony_id");
  CREATE INDEX "_t_highlights_v_order_idx" ON "_t_highlights_v" USING btree ("_order");
  CREATE INDEX "_t_highlights_v_parent_id_idx" ON "_t_highlights_v" USING btree ("_parent_id");
  CREATE INDEX "_t_highlights_v_path_idx" ON "_t_highlights_v" USING btree ("_path");
  CREATE INDEX "_t_grid_v_testimonies_order_idx" ON "_t_grid_v_testimonies" USING btree ("_order");
  CREATE INDEX "_t_grid_v_testimonies_parent_id_idx" ON "_t_grid_v_testimonies" USING btree ("_parent_id");
  CREATE INDEX "_t_grid_v_testimonies_testimony_idx" ON "_t_grid_v_testimonies" USING btree ("testimony_id");
  CREATE INDEX "_t_grid_v_order_idx" ON "_t_grid_v" USING btree ("_order");
  CREATE INDEX "_t_grid_v_parent_id_idx" ON "_t_grid_v" USING btree ("_parent_id");
  CREATE INDEX "_t_grid_v_path_idx" ON "_t_grid_v" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_quote_order_idx" ON "_pages_v_blocks_quote" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_quote_parent_id_idx" ON "_pages_v_blocks_quote" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_quote_path_idx" ON "_pages_v_blocks_quote" USING btree ("_path");
  CREATE INDEX "_team_high_v_members_order_idx" ON "_team_high_v_members" USING btree ("_order");
  CREATE INDEX "_team_high_v_members_parent_id_idx" ON "_team_high_v_members" USING btree ("_parent_id");
  CREATE INDEX "_team_high_v_members_member_idx" ON "_team_high_v_members" USING btree ("member_id");
  CREATE INDEX "_team_high_v_order_idx" ON "_team_high_v" USING btree ("_order");
  CREATE INDEX "_team_high_v_parent_id_idx" ON "_team_high_v" USING btree ("_parent_id");
  CREATE INDEX "_team_high_v_path_idx" ON "_team_high_v" USING btree ("_path");
  CREATE INDEX "_team_medium_v_members_order_idx" ON "_team_medium_v_members" USING btree ("_order");
  CREATE INDEX "_team_medium_v_members_parent_id_idx" ON "_team_medium_v_members" USING btree ("_parent_id");
  CREATE INDEX "_team_medium_v_members_member_idx" ON "_team_medium_v_members" USING btree ("member_id");
  CREATE INDEX "_team_medium_v_order_idx" ON "_team_medium_v" USING btree ("_order");
  CREATE INDEX "_team_medium_v_parent_id_idx" ON "_team_medium_v" USING btree ("_parent_id");
  CREATE INDEX "_team_medium_v_path_idx" ON "_team_medium_v" USING btree ("_path");
  CREATE INDEX "_team_low_v_members_order_idx" ON "_team_low_v_members" USING btree ("_order");
  CREATE INDEX "_team_low_v_members_parent_id_idx" ON "_team_low_v_members" USING btree ("_parent_id");
  CREATE INDEX "_team_low_v_members_member_idx" ON "_team_low_v_members" USING btree ("member_id");
  CREATE INDEX "_team_low_v_order_idx" ON "_team_low_v" USING btree ("_order");
  CREATE INDEX "_team_low_v_parent_id_idx" ON "_team_low_v" USING btree ("_parent_id");
  CREATE INDEX "_team_low_v_path_idx" ON "_team_low_v" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_cta_order_idx" ON "_pages_v_blocks_cta" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_cta_parent_id_idx" ON "_pages_v_blocks_cta" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_cta_path_idx" ON "_pages_v_blocks_cta" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_cta_image_idx" ON "_pages_v_blocks_cta" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_gift_impact_gift_options_order_idx" ON "_pages_v_blocks_gift_impact_gift_options" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gift_impact_gift_options_parent_id_idx" ON "_pages_v_blocks_gift_impact_gift_options" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gift_impact_order_idx" ON "_pages_v_blocks_gift_impact" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_gift_impact_parent_id_idx" ON "_pages_v_blocks_gift_impact" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_gift_impact_path_idx" ON "_pages_v_blocks_gift_impact" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_rich_text_content_order_idx" ON "_pages_v_blocks_rich_text_content" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_rich_text_content_parent_id_idx" ON "_pages_v_blocks_rich_text_content" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_text_content_path_idx" ON "_pages_v_blocks_rich_text_content" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_contact_section_order_idx" ON "_pages_v_blocks_contact_section" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_contact_section_parent_id_idx" ON "_pages_v_blocks_contact_section" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_contact_section_path_idx" ON "_pages_v_blocks_contact_section" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_contact_section_form_idx" ON "_pages_v_blocks_contact_section" USING btree ("form_id");
  CREATE INDEX "_pages_v_parent_idx" ON "_pages_v" USING btree ("parent_id");
  CREATE INDEX "_pages_v_version_hero_version_hero_background_image_idx" ON "_pages_v" USING btree ("version_hero_background_image_id");
  CREATE INDEX "_pages_v_version_hero_version_hero_logo_image_idx" ON "_pages_v" USING btree ("version_hero_logo_image_id");
  CREATE INDEX "_pages_v_version_hero_cta_version_hero_cta_page_idx" ON "_pages_v" USING btree ("version_hero_cta_page_id");
  CREATE INDEX "_pages_v_version_meta_version_meta_image_idx" ON "_pages_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_pages_v_version_version_slug_idx" ON "_pages_v" USING btree ("version_slug");
  CREATE INDEX "_pages_v_version_version_updated_at_idx" ON "_pages_v" USING btree ("version_updated_at");
  CREATE INDEX "_pages_v_version_version_created_at_idx" ON "_pages_v" USING btree ("version_created_at");
  CREATE INDEX "_pages_v_version_version__status_idx" ON "_pages_v" USING btree ("version__status");
  CREATE INDEX "_pages_v_created_at_idx" ON "_pages_v" USING btree ("created_at");
  CREATE INDEX "_pages_v_updated_at_idx" ON "_pages_v" USING btree ("updated_at");
  CREATE INDEX "_pages_v_latest_idx" ON "_pages_v" USING btree ("latest");
  CREATE INDEX "_pages_v_autosave_idx" ON "_pages_v" USING btree ("autosave");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_pages_id_idx" ON "_pages_v_rels" USING btree ("pages_id");
  CREATE INDEX "media_folder_idx" ON "media" USING btree ("folder_id");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_square_sizes_square_filename_idx" ON "media" USING btree ("sizes_square_filename");
  CREATE INDEX "media_sizes_small_sizes_small_filename_idx" ON "media" USING btree ("sizes_small_filename");
  CREATE INDEX "media_sizes_medium_sizes_medium_filename_idx" ON "media" USING btree ("sizes_medium_filename");
  CREATE INDEX "media_sizes_large_sizes_large_filename_idx" ON "media" USING btree ("sizes_large_filename");
  CREATE INDEX "media_sizes_xlarge_sizes_xlarge_filename_idx" ON "media" USING btree ("sizes_xlarge_filename");
  CREATE INDEX "media_sizes_og_sizes_og_filename_idx" ON "media" USING btree ("sizes_og_filename");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "jobs_application_form_idx" ON "jobs" USING btree ("application_form_id");
  CREATE UNIQUE INDEX "jobs_slug_idx" ON "jobs" USING btree ("slug");
  CREATE INDEX "jobs_updated_at_idx" ON "jobs" USING btree ("updated_at");
  CREATE INDEX "jobs_created_at_idx" ON "jobs" USING btree ("created_at");
  CREATE INDEX "jobs__status_idx" ON "jobs" USING btree ("_status");
  CREATE INDEX "_jobs_v_parent_idx" ON "_jobs_v" USING btree ("parent_id");
  CREATE INDEX "_jobs_v_version_version_application_form_idx" ON "_jobs_v" USING btree ("version_application_form_id");
  CREATE INDEX "_jobs_v_version_version_slug_idx" ON "_jobs_v" USING btree ("version_slug");
  CREATE INDEX "_jobs_v_version_version_updated_at_idx" ON "_jobs_v" USING btree ("version_updated_at");
  CREATE INDEX "_jobs_v_version_version_created_at_idx" ON "_jobs_v" USING btree ("version_created_at");
  CREATE INDEX "_jobs_v_version_version__status_idx" ON "_jobs_v" USING btree ("version__status");
  CREATE INDEX "_jobs_v_created_at_idx" ON "_jobs_v" USING btree ("created_at");
  CREATE INDEX "_jobs_v_updated_at_idx" ON "_jobs_v" USING btree ("updated_at");
  CREATE INDEX "_jobs_v_latest_idx" ON "_jobs_v" USING btree ("latest");
  CREATE INDEX "events_image_idx" ON "events" USING btree ("image_id");
  CREATE INDEX "events_registration_form_idx" ON "events" USING btree ("registration_form_id");
  CREATE UNIQUE INDEX "events_slug_idx" ON "events" USING btree ("slug");
  CREATE INDEX "events_updated_at_idx" ON "events" USING btree ("updated_at");
  CREATE INDEX "events_created_at_idx" ON "events" USING btree ("created_at");
  CREATE INDEX "events__status_idx" ON "events" USING btree ("_status");
  CREATE INDEX "_events_v_parent_idx" ON "_events_v" USING btree ("parent_id");
  CREATE INDEX "_events_v_version_version_image_idx" ON "_events_v" USING btree ("version_image_id");
  CREATE INDEX "_events_v_version_version_registration_form_idx" ON "_events_v" USING btree ("version_registration_form_id");
  CREATE INDEX "_events_v_version_version_slug_idx" ON "_events_v" USING btree ("version_slug");
  CREATE INDEX "_events_v_version_version_updated_at_idx" ON "_events_v" USING btree ("version_updated_at");
  CREATE INDEX "_events_v_version_version_created_at_idx" ON "_events_v" USING btree ("version_created_at");
  CREATE INDEX "_events_v_version_version__status_idx" ON "_events_v" USING btree ("version__status");
  CREATE INDEX "_events_v_created_at_idx" ON "_events_v" USING btree ("created_at");
  CREATE INDEX "_events_v_updated_at_idx" ON "_events_v" USING btree ("updated_at");
  CREATE INDEX "_events_v_latest_idx" ON "_events_v" USING btree ("latest");
  CREATE INDEX "team_members_photo_idx" ON "team_members" USING btree ("photo_id");
  CREATE INDEX "team_members_updated_at_idx" ON "team_members" USING btree ("updated_at");
  CREATE INDEX "team_members_created_at_idx" ON "team_members" USING btree ("created_at");
  CREATE INDEX "team_members__status_idx" ON "team_members" USING btree ("_status");
  CREATE INDEX "_team_members_v_parent_idx" ON "_team_members_v" USING btree ("parent_id");
  CREATE INDEX "_team_members_v_version_version_photo_idx" ON "_team_members_v" USING btree ("version_photo_id");
  CREATE INDEX "_team_members_v_version_version_updated_at_idx" ON "_team_members_v" USING btree ("version_updated_at");
  CREATE INDEX "_team_members_v_version_version_created_at_idx" ON "_team_members_v" USING btree ("version_created_at");
  CREATE INDEX "_team_members_v_version_version__status_idx" ON "_team_members_v" USING btree ("version__status");
  CREATE INDEX "_team_members_v_created_at_idx" ON "_team_members_v" USING btree ("created_at");
  CREATE INDEX "_team_members_v_updated_at_idx" ON "_team_members_v" USING btree ("updated_at");
  CREATE INDEX "_team_members_v_latest_idx" ON "_team_members_v" USING btree ("latest");
  CREATE INDEX "testimonies_photo_idx" ON "testimonies" USING btree ("photo_id");
  CREATE INDEX "testimonies_updated_at_idx" ON "testimonies" USING btree ("updated_at");
  CREATE INDEX "testimonies_created_at_idx" ON "testimonies" USING btree ("created_at");
  CREATE INDEX "testimonies__status_idx" ON "testimonies" USING btree ("_status");
  CREATE INDEX "_testimonies_v_parent_idx" ON "_testimonies_v" USING btree ("parent_id");
  CREATE INDEX "_testimonies_v_version_version_photo_idx" ON "_testimonies_v" USING btree ("version_photo_id");
  CREATE INDEX "_testimonies_v_version_version_updated_at_idx" ON "_testimonies_v" USING btree ("version_updated_at");
  CREATE INDEX "_testimonies_v_version_version_created_at_idx" ON "_testimonies_v" USING btree ("version_created_at");
  CREATE INDEX "_testimonies_v_version_version__status_idx" ON "_testimonies_v" USING btree ("version__status");
  CREATE INDEX "_testimonies_v_created_at_idx" ON "_testimonies_v" USING btree ("created_at");
  CREATE INDEX "_testimonies_v_updated_at_idx" ON "_testimonies_v" USING btree ("updated_at");
  CREATE INDEX "_testimonies_v_latest_idx" ON "_testimonies_v" USING btree ("latest");
  CREATE INDEX "popups_target_page_idx" ON "popups" USING btree ("target_page_id");
  CREATE INDEX "popups_image_idx" ON "popups" USING btree ("image_id");
  CREATE INDEX "popups_form_idx" ON "popups" USING btree ("form_id");
  CREATE INDEX "popups_updated_at_idx" ON "popups" USING btree ("updated_at");
  CREATE INDEX "popups_created_at_idx" ON "popups" USING btree ("created_at");
  CREATE INDEX "popups__status_idx" ON "popups" USING btree ("_status");
  CREATE INDEX "_popups_v_parent_idx" ON "_popups_v" USING btree ("parent_id");
  CREATE INDEX "_popups_v_version_version_target_page_idx" ON "_popups_v" USING btree ("version_target_page_id");
  CREATE INDEX "_popups_v_version_version_image_idx" ON "_popups_v" USING btree ("version_image_id");
  CREATE INDEX "_popups_v_version_version_form_idx" ON "_popups_v" USING btree ("version_form_id");
  CREATE INDEX "_popups_v_version_version_updated_at_idx" ON "_popups_v" USING btree ("version_updated_at");
  CREATE INDEX "_popups_v_version_version_created_at_idx" ON "_popups_v" USING btree ("version_created_at");
  CREATE INDEX "_popups_v_version_version__status_idx" ON "_popups_v" USING btree ("version__status");
  CREATE INDEX "_popups_v_created_at_idx" ON "_popups_v" USING btree ("created_at");
  CREATE INDEX "_popups_v_updated_at_idx" ON "_popups_v" USING btree ("updated_at");
  CREATE INDEX "_popups_v_latest_idx" ON "_popups_v" USING btree ("latest");
  CREATE UNIQUE INDEX "redirects_from_idx" ON "redirects" USING btree ("from");
  CREATE INDEX "redirects_updated_at_idx" ON "redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "redirects" USING btree ("created_at");
  CREATE INDEX "redirects_rels_order_idx" ON "redirects_rels" USING btree ("order");
  CREATE INDEX "redirects_rels_parent_idx" ON "redirects_rels" USING btree ("parent_id");
  CREATE INDEX "redirects_rels_path_idx" ON "redirects_rels" USING btree ("path");
  CREATE INDEX "redirects_rels_pages_id_idx" ON "redirects_rels" USING btree ("pages_id");
  CREATE INDEX "forms_blocks_checkbox_order_idx" ON "forms_blocks_checkbox" USING btree ("_order");
  CREATE INDEX "forms_blocks_checkbox_parent_id_idx" ON "forms_blocks_checkbox" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_checkbox_path_idx" ON "forms_blocks_checkbox" USING btree ("_path");
  CREATE INDEX "forms_blocks_country_order_idx" ON "forms_blocks_country" USING btree ("_order");
  CREATE INDEX "forms_blocks_country_parent_id_idx" ON "forms_blocks_country" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_country_path_idx" ON "forms_blocks_country" USING btree ("_path");
  CREATE INDEX "forms_blocks_email_order_idx" ON "forms_blocks_email" USING btree ("_order");
  CREATE INDEX "forms_blocks_email_parent_id_idx" ON "forms_blocks_email" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_email_path_idx" ON "forms_blocks_email" USING btree ("_path");
  CREATE INDEX "forms_blocks_message_order_idx" ON "forms_blocks_message" USING btree ("_order");
  CREATE INDEX "forms_blocks_message_parent_id_idx" ON "forms_blocks_message" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_message_path_idx" ON "forms_blocks_message" USING btree ("_path");
  CREATE INDEX "forms_blocks_number_order_idx" ON "forms_blocks_number" USING btree ("_order");
  CREATE INDEX "forms_blocks_number_parent_id_idx" ON "forms_blocks_number" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_number_path_idx" ON "forms_blocks_number" USING btree ("_path");
  CREATE INDEX "forms_blocks_select_options_order_idx" ON "forms_blocks_select_options" USING btree ("_order");
  CREATE INDEX "forms_blocks_select_options_parent_id_idx" ON "forms_blocks_select_options" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_select_order_idx" ON "forms_blocks_select" USING btree ("_order");
  CREATE INDEX "forms_blocks_select_parent_id_idx" ON "forms_blocks_select" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_select_path_idx" ON "forms_blocks_select" USING btree ("_path");
  CREATE INDEX "forms_blocks_state_order_idx" ON "forms_blocks_state" USING btree ("_order");
  CREATE INDEX "forms_blocks_state_parent_id_idx" ON "forms_blocks_state" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_state_path_idx" ON "forms_blocks_state" USING btree ("_path");
  CREATE INDEX "forms_blocks_text_order_idx" ON "forms_blocks_text" USING btree ("_order");
  CREATE INDEX "forms_blocks_text_parent_id_idx" ON "forms_blocks_text" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_text_path_idx" ON "forms_blocks_text" USING btree ("_path");
  CREATE INDEX "forms_blocks_textarea_order_idx" ON "forms_blocks_textarea" USING btree ("_order");
  CREATE INDEX "forms_blocks_textarea_parent_id_idx" ON "forms_blocks_textarea" USING btree ("_parent_id");
  CREATE INDEX "forms_blocks_textarea_path_idx" ON "forms_blocks_textarea" USING btree ("_path");
  CREATE INDEX "forms_emails_order_idx" ON "forms_emails" USING btree ("_order");
  CREATE INDEX "forms_emails_parent_id_idx" ON "forms_emails" USING btree ("_parent_id");
  CREATE INDEX "forms_updated_at_idx" ON "forms" USING btree ("updated_at");
  CREATE INDEX "forms_created_at_idx" ON "forms" USING btree ("created_at");
  CREATE INDEX "form_submissions_submission_data_order_idx" ON "form_submissions_submission_data" USING btree ("_order");
  CREATE INDEX "form_submissions_submission_data_parent_id_idx" ON "form_submissions_submission_data" USING btree ("_parent_id");
  CREATE INDEX "form_submissions_form_idx" ON "form_submissions" USING btree ("form_id");
  CREATE INDEX "form_submissions_job_idx" ON "form_submissions" USING btree ("job_id");
  CREATE INDEX "form_submissions_event_idx" ON "form_submissions" USING btree ("event_id");
  CREATE INDEX "form_submissions_updated_at_idx" ON "form_submissions" USING btree ("updated_at");
  CREATE INDEX "form_submissions_created_at_idx" ON "form_submissions" USING btree ("created_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_jobs_log_order_idx" ON "payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_has_error_idx" ON "payload_jobs" USING btree ("has_error");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_queue_idx" ON "payload_jobs" USING btree ("queue");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_processing_idx" ON "payload_jobs" USING btree ("processing");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "payload_jobs" USING btree ("created_at");
  CREATE INDEX "payload_folders_folder_type_order_idx" ON "payload_folders_folder_type" USING btree ("order");
  CREATE INDEX "payload_folders_folder_type_parent_idx" ON "payload_folders_folder_type" USING btree ("parent_id");
  CREATE INDEX "payload_folders_name_idx" ON "payload_folders" USING btree ("name");
  CREATE INDEX "payload_folders_folder_idx" ON "payload_folders" USING btree ("folder_id");
  CREATE INDEX "payload_folders_updated_at_idx" ON "payload_folders" USING btree ("updated_at");
  CREATE INDEX "payload_folders_created_at_idx" ON "payload_folders" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("pages_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_jobs_id_idx" ON "payload_locked_documents_rels" USING btree ("jobs_id");
  CREATE INDEX "payload_locked_documents_rels_events_id_idx" ON "payload_locked_documents_rels" USING btree ("events_id");
  CREATE INDEX "payload_locked_documents_rels_team_members_id_idx" ON "payload_locked_documents_rels" USING btree ("team_members_id");
  CREATE INDEX "payload_locked_documents_rels_testimonies_id_idx" ON "payload_locked_documents_rels" USING btree ("testimonies_id");
  CREATE INDEX "payload_locked_documents_rels_popups_id_idx" ON "payload_locked_documents_rels" USING btree ("popups_id");
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" USING btree ("redirects_id");
  CREATE INDEX "payload_locked_documents_rels_forms_id_idx" ON "payload_locked_documents_rels" USING btree ("forms_id");
  CREATE INDEX "payload_locked_documents_rels_form_submissions_id_idx" ON "payload_locked_documents_rels" USING btree ("form_submissions_id");
  CREATE INDEX "payload_locked_documents_rels_payload_folders_id_idx" ON "payload_locked_documents_rels" USING btree ("payload_folders_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "header_nav_items_links_order_idx" ON "header_nav_items_links" USING btree ("_order");
  CREATE INDEX "header_nav_items_links_parent_id_idx" ON "header_nav_items_links" USING btree ("_parent_id");
  CREATE INDEX "header_nav_items_order_idx" ON "header_nav_items" USING btree ("_order");
  CREATE INDEX "header_nav_items_parent_id_idx" ON "header_nav_items" USING btree ("_parent_id");
  CREATE INDEX "header_featured_page_idx" ON "header" USING btree ("featured_page_id");
  CREATE INDEX "header_rels_order_idx" ON "header_rels" USING btree ("order");
  CREATE INDEX "header_rels_parent_idx" ON "header_rels" USING btree ("parent_id");
  CREATE INDEX "header_rels_path_idx" ON "header_rels" USING btree ("path");
  CREATE INDEX "header_rels_pages_id_idx" ON "header_rels" USING btree ("pages_id");
  CREATE INDEX "footer_nav_items_order_idx" ON "footer_nav_items" USING btree ("_order");
  CREATE INDEX "footer_nav_items_parent_id_idx" ON "footer_nav_items" USING btree ("_parent_id");
  CREATE INDEX "footer_newsletter_newsletter_form_idx" ON "footer" USING btree ("newsletter_form_id");
  CREATE INDEX "footer_contact_page_idx" ON "footer" USING btree ("contact_page_id");
  CREATE INDEX "footer_privacy_page_idx" ON "footer" USING btree ("privacy_page_id");
  CREATE INDEX "footer_terms_page_idx" ON "footer" USING btree ("terms_page_id");
  CREATE INDEX "footer_rels_order_idx" ON "footer_rels" USING btree ("order");
  CREATE INDEX "footer_rels_parent_idx" ON "footer_rels" USING btree ("parent_id");
  CREATE INDEX "footer_rels_path_idx" ON "footer_rels" USING btree ("path");
  CREATE INDEX "footer_rels_pages_id_idx" ON "footer_rels" USING btree ("pages_id");
  CREATE INDEX "site_settings_contact_hours_order_idx" ON "site_settings_contact_hours" USING btree ("_order");
  CREATE INDEX "site_settings_contact_hours_parent_id_idx" ON "site_settings_contact_hours" USING btree ("_parent_id");
  CREATE INDEX "site_settings_social_links_order_idx" ON "site_settings_social_links" USING btree ("_order");
  CREATE INDEX "site_settings_social_links_parent_id_idx" ON "site_settings_social_links" USING btree ("_parent_id");
  CREATE INDEX "site_settings_logo_idx" ON "site_settings" USING btree ("logo_id");
  CREATE INDEX "site_settings_admin_logo_idx" ON "site_settings" USING btree ("admin_logo_id");
  CREATE INDEX "site_settings_favicon_idx" ON "site_settings" USING btree ("favicon_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_content_groups" CASCADE;
  DROP TABLE "pages_blocks_content" CASCADE;
  DROP TABLE "pages_blocks_accordion_gallery_options" CASCADE;
  DROP TABLE "pages_blocks_accordion_gallery" CASCADE;
  DROP TABLE "pages_blocks_stats_row_stats" CASCADE;
  DROP TABLE "pages_blocks_stats_row" CASCADE;
  DROP TABLE "pages_blocks_job_listings" CASCADE;
  DROP TABLE "pages_blocks_faq_questions" CASCADE;
  DROP TABLE "pages_blocks_faq" CASCADE;
  DROP TABLE "pages_blocks_form_block" CASCADE;
  DROP TABLE "pages_blocks_event_listings" CASCADE;
  DROP TABLE "pages_blocks_mission_statement" CASCADE;
  DROP TABLE "pages_blocks_giving_directory_monetary_steps" CASCADE;
  DROP TABLE "pages_blocks_giving_directory_monetary" CASCADE;
  DROP TABLE "pages_blocks_giving_directory_goods_steps" CASCADE;
  DROP TABLE "pages_blocks_giving_directory_goods" CASCADE;
  DROP TABLE "pages_blocks_giving_directory" CASCADE;
  DROP TABLE "t_videos_testimonies" CASCADE;
  DROP TABLE "t_videos" CASCADE;
  DROP TABLE "t_highlights_testimonies" CASCADE;
  DROP TABLE "t_highlights" CASCADE;
  DROP TABLE "t_grid_testimonies" CASCADE;
  DROP TABLE "t_grid" CASCADE;
  DROP TABLE "pages_blocks_quote" CASCADE;
  DROP TABLE "team_high_members" CASCADE;
  DROP TABLE "team_high" CASCADE;
  DROP TABLE "team_medium_members" CASCADE;
  DROP TABLE "team_medium" CASCADE;
  DROP TABLE "team_low_members" CASCADE;
  DROP TABLE "team_low" CASCADE;
  DROP TABLE "pages_blocks_cta" CASCADE;
  DROP TABLE "pages_blocks_gift_impact_gift_options" CASCADE;
  DROP TABLE "pages_blocks_gift_impact" CASCADE;
  DROP TABLE "pages_blocks_rich_text_content" CASCADE;
  DROP TABLE "pages_blocks_contact_section" CASCADE;
  DROP TABLE "pages" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "_pages_v_blocks_content_groups" CASCADE;
  DROP TABLE "_pages_v_blocks_content" CASCADE;
  DROP TABLE "_pages_v_blocks_accordion_gallery_options" CASCADE;
  DROP TABLE "_pages_v_blocks_accordion_gallery" CASCADE;
  DROP TABLE "_pages_v_blocks_stats_row_stats" CASCADE;
  DROP TABLE "_pages_v_blocks_stats_row" CASCADE;
  DROP TABLE "_pages_v_blocks_job_listings" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_questions" CASCADE;
  DROP TABLE "_pages_v_blocks_faq" CASCADE;
  DROP TABLE "_pages_v_blocks_form_block" CASCADE;
  DROP TABLE "_pages_v_blocks_event_listings" CASCADE;
  DROP TABLE "_pages_v_blocks_mission_statement" CASCADE;
  DROP TABLE "_pages_v_blocks_giving_directory_monetary_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_giving_directory_monetary" CASCADE;
  DROP TABLE "_pages_v_blocks_giving_directory_goods_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_giving_directory_goods" CASCADE;
  DROP TABLE "_pages_v_blocks_giving_directory" CASCADE;
  DROP TABLE "_t_videos_v_testimonies" CASCADE;
  DROP TABLE "_t_videos_v" CASCADE;
  DROP TABLE "_t_highlights_v_testimonies" CASCADE;
  DROP TABLE "_t_highlights_v" CASCADE;
  DROP TABLE "_t_grid_v_testimonies" CASCADE;
  DROP TABLE "_t_grid_v" CASCADE;
  DROP TABLE "_pages_v_blocks_quote" CASCADE;
  DROP TABLE "_team_high_v_members" CASCADE;
  DROP TABLE "_team_high_v" CASCADE;
  DROP TABLE "_team_medium_v_members" CASCADE;
  DROP TABLE "_team_medium_v" CASCADE;
  DROP TABLE "_team_low_v_members" CASCADE;
  DROP TABLE "_team_low_v" CASCADE;
  DROP TABLE "_pages_v_blocks_cta" CASCADE;
  DROP TABLE "_pages_v_blocks_gift_impact_gift_options" CASCADE;
  DROP TABLE "_pages_v_blocks_gift_impact" CASCADE;
  DROP TABLE "_pages_v_blocks_rich_text_content" CASCADE;
  DROP TABLE "_pages_v_blocks_contact_section" CASCADE;
  DROP TABLE "_pages_v" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "jobs" CASCADE;
  DROP TABLE "_jobs_v" CASCADE;
  DROP TABLE "events" CASCADE;
  DROP TABLE "_events_v" CASCADE;
  DROP TABLE "team_members" CASCADE;
  DROP TABLE "_team_members_v" CASCADE;
  DROP TABLE "testimonies" CASCADE;
  DROP TABLE "_testimonies_v" CASCADE;
  DROP TABLE "popups" CASCADE;
  DROP TABLE "_popups_v" CASCADE;
  DROP TABLE "redirects" CASCADE;
  DROP TABLE "redirects_rels" CASCADE;
  DROP TABLE "forms_blocks_checkbox" CASCADE;
  DROP TABLE "forms_blocks_country" CASCADE;
  DROP TABLE "forms_blocks_email" CASCADE;
  DROP TABLE "forms_blocks_message" CASCADE;
  DROP TABLE "forms_blocks_number" CASCADE;
  DROP TABLE "forms_blocks_select_options" CASCADE;
  DROP TABLE "forms_blocks_select" CASCADE;
  DROP TABLE "forms_blocks_state" CASCADE;
  DROP TABLE "forms_blocks_text" CASCADE;
  DROP TABLE "forms_blocks_textarea" CASCADE;
  DROP TABLE "forms_emails" CASCADE;
  DROP TABLE "forms" CASCADE;
  DROP TABLE "form_submissions_submission_data" CASCADE;
  DROP TABLE "form_submissions" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_jobs_log" CASCADE;
  DROP TABLE "payload_jobs" CASCADE;
  DROP TABLE "payload_folders_folder_type" CASCADE;
  DROP TABLE "payload_folders" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "header_nav_items_links" CASCADE;
  DROP TABLE "header_nav_items" CASCADE;
  DROP TABLE "header" CASCADE;
  DROP TABLE "header_rels" CASCADE;
  DROP TABLE "footer_nav_items" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "footer_rels" CASCADE;
  DROP TABLE "site_settings_contact_hours" CASCADE;
  DROP TABLE "site_settings_social_links" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_content_text_position";
  DROP TYPE "public"."enum_pages_blocks_stats_row_text_position";
  DROP TYPE "public"."enum_pages_blocks_giving_directory_monetary_priority";
  DROP TYPE "public"."enum_pages_blocks_giving_directory_monetary_link_type";
  DROP TYPE "public"."enum_pages_blocks_giving_directory_goods_priority";
  DROP TYPE "public"."enum_pages_blocks_giving_directory_goods_link_type";
  DROP TYPE "public"."enum_pages_blocks_quote_impact";
  DROP TYPE "public"."enum_pages_blocks_cta_impact";
  DROP TYPE "public"."enum_pages_blocks_cta_primary_link_type";
  DROP TYPE "public"."enum_pages_blocks_cta_secondary_link_type";
  DROP TYPE "public"."enum_pages_blocks_gift_impact_gift_options_link_type";
  DROP TYPE "public"."enum_pages_blocks_gift_impact_button_link_type";
  DROP TYPE "public"."enum_pages_hero_type";
  DROP TYPE "public"."enum_pages_hero_primary_button_type";
  DROP TYPE "public"."enum_pages_hero_secondary_button_type";
  DROP TYPE "public"."enum_pages_status";
  DROP TYPE "public"."enum__pages_v_blocks_content_text_position";
  DROP TYPE "public"."enum__pages_v_blocks_stats_row_text_position";
  DROP TYPE "public"."enum__pages_v_blocks_giving_directory_monetary_priority";
  DROP TYPE "public"."enum__pages_v_blocks_giving_directory_monetary_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_giving_directory_goods_priority";
  DROP TYPE "public"."enum__pages_v_blocks_giving_directory_goods_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_quote_impact";
  DROP TYPE "public"."enum__pages_v_blocks_cta_impact";
  DROP TYPE "public"."enum__pages_v_blocks_cta_primary_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_cta_secondary_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_gift_impact_gift_options_link_type";
  DROP TYPE "public"."enum__pages_v_blocks_gift_impact_button_link_type";
  DROP TYPE "public"."enum__pages_v_version_hero_type";
  DROP TYPE "public"."enum__pages_v_version_hero_primary_button_type";
  DROP TYPE "public"."enum__pages_v_version_hero_secondary_button_type";
  DROP TYPE "public"."enum__pages_v_version_status";
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_jobs_opportunity_type";
  DROP TYPE "public"."enum_jobs_priority";
  DROP TYPE "public"."enum_jobs_status";
  DROP TYPE "public"."enum__jobs_v_version_opportunity_type";
  DROP TYPE "public"."enum__jobs_v_version_priority";
  DROP TYPE "public"."enum__jobs_v_version_status";
  DROP TYPE "public"."enum_events_event_status";
  DROP TYPE "public"."enum_events_status";
  DROP TYPE "public"."enum__events_v_version_event_status";
  DROP TYPE "public"."enum__events_v_version_status";
  DROP TYPE "public"."enum_team_members_group";
  DROP TYPE "public"."enum_team_members_status";
  DROP TYPE "public"."enum__team_members_v_version_group";
  DROP TYPE "public"."enum__team_members_v_version_status";
  DROP TYPE "public"."enum_testimonies_status";
  DROP TYPE "public"."enum__testimonies_v_version_status";
  DROP TYPE "public"."enum_popups_status";
  DROP TYPE "public"."enum__popups_v_version_status";
  DROP TYPE "public"."enum_redirects_to_type";
  DROP TYPE "public"."enum_forms_confirmation_type";
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  DROP TYPE "public"."enum_payload_jobs_log_state";
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  DROP TYPE "public"."enum_payload_folders_folder_type";
  DROP TYPE "public"."enum_header_nav_items_links_link_type";
  DROP TYPE "public"."enum_header_nav_items_type";
  DROP TYPE "public"."enum_header_nav_items_link_type";
  DROP TYPE "public"."enum_footer_nav_items_link_type";
  DROP TYPE "public"."enum_site_settings_social_links_platform";`)
}
