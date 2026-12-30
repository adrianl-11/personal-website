# Static site served by nginx on Cloud Run
FROM nginx:1.27-alpine

# Cloud Run sends traffic to $PORT (8080 by default).
# The nginx image fills ${PORT} into templates at startup.
ENV PORT=8080
COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template

COPY index.html projects.html about.html contact.html styles.css filter.js favicon.svg favicon-32.png apple-touch-icon.png /usr/share/nginx/html/

EXPOSE 8080
