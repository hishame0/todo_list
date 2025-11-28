FROM mysql:8.1

# ENV MYSQL_ROOT_PASSWORD=test
# ENV MYSQL_DATABASE=todo

COPY todo.sql /docker-entrypoint-initdb.d/
