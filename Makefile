.PHONY: install dev front back

install:
	cd front && yarn install
	cd back && mvn dependency:go-offline

dev:
	$(MAKE) -j2 front back

front:
	cd front && yarn dev

back:
back:
	cd back && set -a && . ../.env && set +a && mvn spring-boot:run