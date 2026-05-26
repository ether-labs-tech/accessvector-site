# AccessVector marketing site

Static marketing site for AccessVector (https://accessvector.ai). Pure
HTML/CSS/JS — no build step, no framework, no package manager. Edits to
files in this repo are the deploy.

Pages live at the repo root as extensionless files (`founder`, `compare`,
`demo`, `how-it-works`) plus `index.html`. Apache rewrites map `/founder`
to `founder.html`-style requests; see `deploy/accessvector.conf`.

## Local development

The site is plain static files, so any HTTP server works. The
extensionless URLs only resolve correctly under Apache with the rewrite
rules in `deploy/accessvector.conf` (or the in-tree `.htaccess`).

Quick preview (extensionless links will 404, but `index.html` works):

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

For full fidelity (extensionless URLs, HTTPS-style cache headers), run
Apache locally — see the production steps below, pointing `DocumentRoot`
at your clone instead of `/var/www/accessvector`.

## Production deployment (Ubuntu / Debian + Apache)

One-time server setup:

```sh
sudo apt update
sudo apt install -y apache2 certbot python3-certbot-apache git
sudo a2enmod rewrite headers ssl
```

Clone the site and install the vhost:

```sh
sudo git clone git@github.com:ether-labs-tech/accessvector-site.git /var/www/accessvector
sudo cp /var/www/accessvector/deploy/accessvector.conf /etc/apache2/sites-available/
sudo a2ensite accessvector
sudo a2dissite 000-default
sudo systemctl reload apache2
```

Obtain a TLS cert (certbot writes to the paths the vhost expects):

```sh
sudo certbot --apache -d accessvector.ai -d www.accessvector.ai
```

For a different domain, edit `ServerName`, `ServerAlias`, and the
`SSLCertificate*` paths in `deploy/accessvector.conf` before installing.

## Updating the live site

```sh
sudo /var/www/accessvector/deploy/deploy.sh
```

The script fast-forwards `main`, reinstalls the vhost only if
`deploy/accessvector.conf` has changed (running `apache2ctl configtest`
before reloading), and otherwise touches nothing — Apache serves static
files live on every request.

## Project structure

| Path                       | Purpose                                       |
|----------------------------|-----------------------------------------------|
| `index.html`               | Homepage                                      |
| `founder`, `compare`, `demo`, `how-it-works` | Extensionless HTML pages    |
| `styles.css`, `how-it-works.css` | Stylesheets                             |
| `script.js`                | Particle animation, scroll, mobile menu       |
| `.htaccess`                | Per-directory Apache rewrites (clean URLs)    |
| `deploy/accessvector.conf` | Production vhost (HTTPS, redirects, caching)  |
| `deploy/deploy.sh`         | Pull latest + reinstall vhost if changed      |
| `sitemap.xml`              | Search engine sitemap                         |
| `globe.mp4`, `*.png`, `*.jpg`, `*.svg` | Media assets                      |
