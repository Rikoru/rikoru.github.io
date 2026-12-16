SHELL = /bin/bash

SRC = ./src/
HEADER = _header
FOOTER = _footer
MAIN = main

all: main prettier-write prettier-check
	@echo 'Build succeeded'

main:
	@cat $(SRC){$(HEADER),$(MAIN),$(FOOTER)}.html > ./index.html

prettier-check:
	@npx prettier -c ./*.html

prettier-write:
	@echo 'Running prettier'
	@npx prettier -w ./*.html
