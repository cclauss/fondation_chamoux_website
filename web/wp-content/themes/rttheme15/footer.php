		<div class="clear"></div>
		</div>
		<?php if(!get_option(THEMESLUG.'_remove_curvs')):?><div class="content_bottom"></div><?php endif;?>
		</div>
	</div>
	<div class="clear"></div>

	<!-- footer --> 
	<div id="footer">

			<!-- footer links -->
			<?php if ( has_nav_menu( 'rt-theme-footer-navigation' ) ): // check if user created a custom menu and assinged to the rt-theme's location ?>				
				<?php 			    
				//call the footer menu
				$topmenuVars = array(
				    'depth'		 => 1,
				    'menu_id'         => '',
				    'menu_class'      => 'footer_links', 
				    'echo'            => false,
				    'container'       => '', 
				    'container_class' => '', 
				    'container_id'    => '',
				    'theme_location'  => 'rt-theme-footer-navigation' 
				);
				
				$footer_menu=wp_nav_menu($topmenuVars);
				echo add_class_first_item($footer_menu);
				?>
			<?php else:?> 
				<?php 			    
				//call the footer menu
				$topmenuVars = array(
				    'menu'            => 'RT Theme Footer Navigation Menu',
				    'depth'		  => 1,
				    'menu_id'         => '',
				    'menu_class'      => 'footer_links', 
				    'echo'            => false,
				    'container'       => '', 
				    'container_class' => '', 
				    'container_id'    => '',
				    'theme_location'  => 'rt-theme-footer-navigation' 
				);
				
				$footer_menu=wp_nav_menu($topmenuVars);
				echo add_class_first_item($footer_menu);
				?>
			<?php endif;?> 
			<!-- / footer links -->
				
			<!-- copyright text -->
			<div class="copyright"><?php echo wpml_t(THEMESLUG, 'Footer Copyright Text', get_option(THEMESLUG.'_footer_copy'));?></div>
			<!-- / copyright text -->			
	</div>
	<!-- / footer --> 
	
</div>
<!-- / background wrapper --> 

<?php echo get_option( THEMESLUG.'_google_analytics');?>
<?php wp_footer();?>
</body>
</html>