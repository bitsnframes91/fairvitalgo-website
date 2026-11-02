# Rollback

The deploy workflow keeps all previous release directories. Never delete the current release while serving traffic.

After operator approval, connect as the existing deploy user. Confirm the absolute deployment base and inspect `readlink /var/www/fairvitalgo.de/current` and `ls -l /var/www/fairvitalgo.de/releases`. Choose an actual previous known-good release ID from deployment records; verify its `index.html`, all languages and assets. Do not interpolate untrusted paths.

For the default approved base and a reviewed literal ID, create a temporary symlink `ln -s releases/<known-good-id> /var/www/fairvitalgo.de/.rollback-reviewed` and replace atomically with `mv -Tf /var/www/fairvitalgo.de/.rollback-reviewed /var/www/fairvitalgo.de/current`. Ensure the temporary name does not already exist and current is a symlink. Nginx needs no reload for static content changes.

Verify public routes, resources, contact links, redirects and headers; record rollback release/time and incident reason. Existing client caches may retain hashed assets from the previous release; normal navigation refreshes HTML. Unhashed images use short revalidation. Retain both release directories for investigation. Any pruning is an explicitly reviewed administrator action confined to verified release paths.
