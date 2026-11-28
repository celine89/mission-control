---
title: Docker networking basics
topic: docker
type: note
status: star
date: 2026-11-27
---

_Sample note: replace it with your own._

Containers on the default `bridge` network can only reach each other by IP.
A user-defined bridge network adds automatic DNS, so containers can reach
each other by name:

```bash
docker network create app-net
docker run -d --name db --network app-net postgres
docker run -d --name web --network app-net my-web-image
# inside "web", the database is reachable as host "db"
```
