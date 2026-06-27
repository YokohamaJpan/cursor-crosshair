UUID = cursor-crosshair@MSK-Bridge
INSTALLDIR = $(HOME)/.local/share/gnome-shell/extensions/$(UUID)

.PHONY: all install uninstall pack clean

all:
	@echo "Available commands:"
	@echo "  make install   - Install the extension locally"
	@echo "  make uninstall - Remove the locally installed extension"
	@echo "  make pack      - Package the extension into a ZIP file for release"
	@echo "  make clean     - Remove compiled schemas and packaged ZIP"

install:
	@echo "Installing extension to $(INSTALLDIR)..."
	mkdir -p $(INSTALLDIR)
	cp -r extension.js prefs.js metadata.json schemas $(INSTALLDIR)/
	glib-compile-schemas $(INSTALLDIR)/schemas/
	@echo "Installation complete. Please restart GNOME Shell (Alt+F2 -> r -> Enter) and enable it."

uninstall:
	@echo "Uninstalling extension..."
	rm -rf $(INSTALLDIR)
	@echo "Uninstalled."

pack: clean
	@echo "Packaging extension..."
	glib-compile-schemas schemas/
	zip -r $(UUID).zip extension.js prefs.js metadata.json schemas/
	@echo "Packaged to $(UUID).zip"

clean:
	rm -f $(UUID).zip
	rm -f schemas/gschemas.compiled
