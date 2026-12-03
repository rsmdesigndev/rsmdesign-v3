import { gql } from "graphql-request";
import type { PageServerLoad } from "./$types";
import { cmsClient } from "$lib/cms";
import { prefetchDataFeeds } from "$lib/cms/dataFeed/dataFeedPrefetch";
import { error } from "@sveltejs/kit";

export const _query = gql`
	query WorkSlug($slug: String!) {
		projects(filter: { slug: { _eq: $slug }, visibility: { _neq: "archived" } }
		) {
			slug
			sort
			client
			collaborators
			collaborator_new
			date_created
			date_updated
			design_awards
			hero_image_crop_attachment
			hero_video_id
			home_page_slider
			hero_image {
				title
				filename_disk
				description
			}
			grid_image {
				filename_disk
				title
				description
			}
			geographical_regions {
				geographical_regions_id {
					slug
				}
			}
			location
			markets {
				markets_id {
					slug
					name
					short_name
				}
			}
			non_linked_markets
			non_linked_services
			project_architect {
				collaborators_id {
					collaborator_name
					collaborator_website
				}
			}
			project_architect_count
			project_client {
				collaborators_id {
					collaborator_name
					collaborator_website
				}
			}
			project_client_count
			project_developer {
				collaborators_id {
					collaborator_name
					collaborator_website
				}
			}
			project_developer_count
			project_fabricator {
				collaborators_id {
					collaborator_name
					collaborator_website
				}
			}
			project_fabricator_count
			project_landscape {
				collaborators_id {
					collaborator_name
					collaborator_website
				}
			}
			project_landscape_count
			project_lighting {
				collaborators_id {
					collaborator_name
					collaborator_website
				}
			}
			project_lighting_count
			project_other_collaborators {
				collaborators_id {
					collaborator_name
					collaborator_website
				}
			}
			project_other_collaborators_count
			project_painter {
				collaborators_id {
					collaborator_name
					collaborator_website
				}
			}
			project_painter_count
			project_photographer {
				collaborators_id {
					collaborator_name
					collaborator_website
				}
			}
			project_photographer_count
			project_sign_painter {
				collaborators_id {
					collaborator_name
					collaborator_website
				}
			}
			project_sign_painter_count
			project_use_page_blocks_v3
			project_page_blocks_v3 {
				item {
					__typename
					... on page_blocks_v3_organism_card_row {
						section_background_color
						section_color_theme
						change_breadcrumbs
						section_anchor_text
						section_anchor_link
						section_padding_top
						section_padding_bottom
						columns_alignment
						columns {
							grid_col_start_units
							grid_col_start
							grid_col_end_units
							grid_col_end
							grid_col_start_units_tablet
							grid_col_start_tablet
							grid_col_end_units_tablet
							grid_col_end_tablet
							column_hidden_on_mobile
							column_interaction_on_scroll
							column_interaction_exclude_first_item
							column_interaction_active_highlight
							column_item_spacing
							column_padding_left
							column_padding_right
							column_sticky
							column_items {
								item {
									__typename
									... on page_blocks_v3_molecule_accordion {
										accordion_first_item_open
										accordion_heading_size
										accordion_items
									}
									... on page_blocks_v3_molecule_card {
										card_item_spacing
										card_link
										card_atoms {
											item {
												__typename
												... on page_blocks_v3_atom_blockquote {
													blockquote_size
													blockquote_text
													blockquote_has_attribution
													blockquote_attribution
													blockquote_has_citation
													blockquote_citation
													blockquote_link
												}
												... on page_blocks_v3_atom_cta {
													cta_type
													cta_icon
													cta_icon_position
													cta_style
													cta_hover_highlight
													cta_text_bold
													cta_text_light
													cta_link
												}
												... on page_blocks_v3_atom_heading {
													heading_type
													heading_primary
													heading_size
													heading_weight
													heading_has_small_text
													heading_small
													heading_has_large_text
													heading_large
													heading_has_superscript
													heading_superscript
												}
												... on page_blocks_v3_atom_media {
													media_type
													media_image {
														filename_disk
														title
														description
													}
													media_video_fallback_image {
														filename_disk
														title
														description
													}
													media_video_native {
														id
														title
														type
														filename_disk
													}
													media_video_source
													media_video_vimeo
													media_video_youtube
													media_slider {
														directus_files_id {
															filename_disk
															title
															description
														}
													}
													media_slider_autoplay
													media_slider_autoplay_interval
													media_slider_images_per_slide
													media_swiper {
														directus_files_id {
															filename_disk
															title
															description
														}
													}
													media_swiper_start_position
													media_caption
												}
												... on page_blocks_v3_atom_rich_text {
													rich_text_size
													rich_text_content
													rich_text_has_read_more
													rich_text_content_read_more
												}
												... on page_blocks_v3_atom_spacer {
													spacer_height
												}
											}
										}
									}
									... on page_blocks_v3_organism_card_carousel {
										carousel_autoplay
										carousel_autoplay_interval
										carousel_show_arrows
										carousel_arrow_style
										carousel_cards_per_slide
										carousel_cards {
											card_item_spacing
											card_link
											card_atoms {
												item {
													__typename
													... on page_blocks_v3_atom_blockquote {
														blockquote_size
														blockquote_text
														blockquote_has_attribution
														blockquote_attribution
														blockquote_has_citation
														blockquote_citation
														blockquote_link
													}
													... on page_blocks_v3_atom_cta {
														cta_type
														cta_icon
														cta_icon_position
														cta_style
														cta_hover_highlight
														cta_text_bold
														cta_text_light
														cta_link
													}
													... on page_blocks_v3_atom_heading {
														heading_type
														heading_primary
														heading_size
														heading_weight
														heading_has_small_text
														heading_small
														heading_has_large_text
														heading_large
														heading_has_superscript
														heading_superscript
													}
													... on page_blocks_v3_atom_media {
														media_type
														media_image {
															filename_disk
															title
															description
														}
														media_video_source
														media_video_vimeo
														media_video_youtube
														media_slider_autoplay
														media_slider_autoplay_interval
														media_slider_images_per_slide
														media_swiper_start_position
														media_caption
													}
													... on page_blocks_v3_atom_rich_text {
														rich_text_size
														rich_text_content
														rich_text_has_read_more
														rich_text_content_read_more
													}
													... on page_blocks_v3_atom_spacer {
														spacer_height
													}
												}
											}
										}
									}
									... on page_blocks_v3_molecule_table {
										table_heading_size
										table_data_size
										table_first_row_header
										table_content
									}
									... on page_blocks_v3_molecule_contact_form {
										form
										form_type
									}
									... on page_blocks_v3_molecule_cta_list {
										cta_list_size
										cta_list_hover_highlight
										cta_list_icon
										cta_list_source
										cta_list_has_heading
										cta_list_heading
										cta_list_heading_style
										cta_list_items {
											cta_style
											cta_hover_highlight
											cta_text_bold
											cta_text_light
											cta_link
										}
									}
									... on page_blocks_v3_atom_spacer {
										spacer_height
									}
								}
							}
						}
					}
					... on page_blocks_v3_organism_data_feed {
						section_background_color
						section_color_theme
						change_breadcrumbs
						section_anchor_text
						section_anchor_link
						section_padding_top
						section_padding_bottom
						feed_source
						feed_show_filter_menu
						feed_filter_logic
						feed_filter_markets {
							markets_id {
								id
								filter_button_name
							}
						}
						feed_filter_services {
							services_id {
								id
								filter_button_name
							}
						}
						feed_filter_location_cities {
							locations_cities_id {
								id
								city_name
							}
						}
						feed_filter_studio_locations {
							studio_locations_id {
								id
								location
							}
						}
						feed_filter_design_team {
							team_id {
								id
								name
							}
						}
						feed_filter_topics {
							news_topics_id {
								id
								name
							}
						}
						feed_filter_authors {
							team_id {
								id
								name
							}
						}
						feed_view
						feed_load_functionality
						feed_grid_columns
						feed_grid_rows_per_load
						feed_grid_style
						feed_grid_dynamic_start_position
						feed_grid_dynamic_images {
							directus_files_id {
								filename_disk
								title
								description
							}
						}
						feed_grid_parallax_direction
						feed_grid_image_drop_shadow
						feed_table_style
						feed_table_image_position
						feed_table_items_per_load
						feed_ticker_sizing
						feed_cards {
							card_item_spacing
							card_atoms {
								item {
									__typename
									... on page_blocks_v3_atom_blockquote {
										blockquote_size
										blockquote_text
										blockquote_has_attribution
										blockquote_attribution
										blockquote_has_citation
										blockquote_citation
										blockquote_link
									}
									... on page_blocks_v3_atom_cta {
										cta_type
										cta_icon
										cta_icon_position
										cta_style
										cta_hover_highlight
										cta_text_bold
										cta_text_light
										cta_link
									}
									... on page_blocks_v3_atom_heading {
										heading_type
										heading_primary
										heading_size
										heading_weight
										heading_has_small_text
										heading_small
										heading_has_large_text
										heading_large
										heading_has_superscript
										heading_superscript
									}
									... on page_blocks_v3_atom_media {
										media_type
										media_image {
											filename_disk
											width
											height
											title
											description
										}
										media_video_source
										media_video_vimeo
										media_video_youtube
										media_slider {
											directus_files_id {
												filename_disk
												title
												description
											}
										}
										media_slider_images_per_slide
										media_swiper {
											directus_files_id {
												filename_disk
												title
												description
											}
										}
										media_caption
									}
									... on page_blocks_v3_atom_rich_text {
										rich_text_size
										rich_text_content
										rich_text_has_read_more
										rich_text_content_read_more
									}
									... on page_blocks_v3_atom_spacer {
										spacer_height
									}
								}
							}
						}
					}
					... on page_blocks_v3_organism_hero {
						section_background_color
						section_color_theme
						hero_style
						hero_media_type
						hero_image {
							filename_disk
							title
							description
						}
						hero_video_source
						hero_video_native {
							id
							title
							type
							filename_disk
						}
						hero_video_native_mobile {
							id
							title
							type
							filename_disk
						}
						hero_video_vimeo
						hero_video_youtube
						hero_headline
					}
				}
			}
			page_content {
				item {
					__typename
					... on page_block_accordion {
						span_columns
						col_units
						col_start
						padding_left
						padding_right
						span_rows
						padding_top
						anchor_id
						first_item_open
						one_at_a_time
						items
					}
					... on page_block_accordion_with_slider {
						padding_top
						anchor_id
						layout
						accordion_position
						slider_items {
							heading
							rich_text
							cta_text
							cta_link
							image {
								filename_disk
								title
								description
							}
						}
					}
					... on page_block_before_after_swiper {
						span_columns
						col_units
						col_start
						padding_left
						padding_right
						span_rows
						padding_top
						anchor_id
						images {
							directus_files_id {
								filename_disk
								title
								description
							}
						}
						swiper_start_position
					}
					... on page_block_blockquote {
						span_columns
						col_units
						col_start
						padding_left
						padding_right
						span_rows
						padding_top
						anchor_id
						attribution
						body
						citation
						font_size
					}
					... on page_block_cards {
						span_columns
						col_units
						col_start
						padding_left
						padding_right
						span_rows
						padding_top
						anchor_id
						cards_per_row
						row_divider_color
						card_padding_horizontal
						card_padding_vertical
						callout_size
						text_size
						text_padding
						text_alignment
						image_mask
						image_padding
						image_hover_effect
						cta_alignment
						card_items {
							image {
								filename_disk
								title
								description
							}
							callout
							callout_size_override
							rich_text
							cta_text
							cta_link
							cta_alignment_override
						}
					}
					... on page_block_carousel {
						id
						span_columns
						col_units
						col_start
						padding_left
						padding_right
						span_rows
						padding_top
						anchor_id
						images_per_slide
						animation
						animation_duration_ms
						autoplay
						autoplay_interval
						show_indexes
						show_arrows
						images {
							directus_files_id {
								filename_disk
								title
								description
							}
						}
					}
					... on page_block_cta {
						span_columns
						col_units
						col_start
						padding_left
						padding_right
						span_rows
						padding_top
						anchor_id
						heading_size
						heading
						text_size
						text_alignment
						link
						text
					}
					... on page_block_cta_list {
						span_columns
						col_units
						col_start
						padding_left
						padding_right
						span_rows
						padding_top
						anchor_id
						items
					}
					... on page_block_cta_list_with_slider {
						padding_top
						anchor_id
						layout
						list_position
						list_items {
							linkUrl
							linkText
							image {
								filename_disk
								title
								description
							}
						}
					}
					... on page_block_featured_page {
						span_columns
						col_units
						col_start
						span_rows
						padding_top
						anchor_id
						media_position
						background_image {
							filename_disk
							title
							description
						}
						background_image_mobile {
							filename_disk
							title
							description
						}
						youtube_id
						vimeo_id
						small_subheading
						large_primary_heading
						rich_text
						cta_text
						cta_link
						heading_only
						white_text
					}
					... on page_block_heading {
						span_columns
						col_units
						col_start
						padding_left
						padding_right
						span_rows
						row_alignment
						padding_top
						anchor_id
						type
						primary_heading
						small_heading
						large_heading
						superscript_text
					}
					... on page_block_image_row {
						span_columns
						col_units
						col_start
						padding_left
						padding_right
						span_rows
						padding_top
						anchor_id
						layout
						caption
						images {
							directus_files_id {
								title
								description
								filename_disk
							}
						}
						emptyColumn
						fullBleedColumns
					}
					... on page_block_list {
						span_columns
						col_units
						col_start
						padding_left
						padding_right
						span_rows
						padding_top
						anchor_id
						link_hover_effect
						heading_size
						text_size
						text_alignment
						section_heading
						items
						list_columns
						view_more_text
						view_more_link
					}
					... on page_block_projects_grid {
						padding_top
						anchor_id
						num_projects
						load_functionality
						grid_type
						show_filters
					}
					... on page_block_rich_text {
						span_columns
						col_units
						col_start
						padding_left
						padding_right
						span_rows
						padding_top
						anchor_id
						text_size
						content
					}
					... on page_block_spacer {
						id
					}
					... on page_block_video {
						span_columns
						col_units
						col_start
						padding_left
						padding_right
						span_rows
						padding_top
						anchor_id
						vimeo_id
						youtube_id
						native_video {
							id
							title
							type
							filename_disk
						}
						enable_autoplay
						enable_looping
						enable_controls
					}
					... on page_block_testimonial_carousel {
						heading
						testimonials {
							item {
								...on testimonials {
									quote_attribution
									quote_attribution_job_title
									company_name
									quote
									banner_image {
										title
										description
										filename_disk
									}
									associated_project {
										slug
										project_title
										location
									}
								}
							}
						}
					}
				}
			}
			project_description
			project_location_city {
				city_name
				state_province {
					state_province_name
				}
				country {
					country_name
				}
			}
			project_opening_date
			project_title
			project_title_short
			seo_page_description
			services {
				services_id {
					slug
					name
					short_name
				}
			}
			slider_images {
				directus_files_id {
					filename_disk
					title
					description
				}
			}
			studio_locations {
				studio_locations_id {
					slug
					location
				}
			}
			visibility
		}
		awards(
			filter: { project: { slug: { _eq: $slug } }, visibility: { _nin: ["draft", "archived"] } }
			sort: ["-year", "-awards_page_sort"]
		) {
			award_body_designation
			award_external_link
		}
	}
`;

export const load: PageServerLoad = async ({ params }) => {
	const res = await cmsClient.WorkSlug({ slug: params.slug });

	if (res.projects.length === 0) {
		throw error(404);
	}

	return { 
		project: {
			...res.projects[0],
			project_page_blocks_v3: await prefetchDataFeeds(res.projects[0]?.project_page_blocks_v3)
		},
		awards: res.awards
	};
};