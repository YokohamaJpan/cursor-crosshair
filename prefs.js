import Adw from 'gi://Adw';
import Gtk from 'gi://Gtk';
import Gdk from 'gi://Gdk';
import { ExtensionPreferences } from 'resource:///org/gnome/Shell/Extensions/js/extensions/prefs.js';

export default class CrosshairPreferences extends ExtensionPreferences {
    fillPreferencesWindow(window) {
        const settings = this.getSettings();
        const page = new Adw.PreferencesPage();
        const group = new Adw.PreferencesGroup({ title: 'Crosshair Settings' });
        page.add(group);

        // Color
        const rowColor = new Adw.ActionRow({ title: 'Color' });
        const hexToRgba = (hex) => {
            const rgba = new Gdk.RGBA();
            try { rgba.parse(hex); } catch (e) { rgba.parse("#FFFF00"); }
            return rgba;
        };
        const rgbaToHex = (rgba) => {
            let r = Math.round(rgba.red * 255);
            let g = Math.round(rgba.green * 255);
            let b = Math.round(rgba.blue * 255);
            return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
        };

        const colorDialog = new Gtk.ColorDialog();
        const colorButton = new Gtk.ColorDialogButton({
            dialog: colorDialog,
            rgba: hexToRgba(settings.get_string('crosshair-color')),
            valign: Gtk.Align.CENTER
        });
        colorButton.connect('notify::rgba', () => {
            settings.set_string('crosshair-color', rgbaToHex(colorButton.rgba));
        });
        rowColor.add_suffix(colorButton);
        group.add(rowColor);

        // Thickness
        const thickItems = Array.from({length: 10}, (_, i) => (i + 1).toString());
        const rowThick = new Adw.ComboRow({
            title: 'Thickness (px)',
            model: Gtk.StringList.new(thickItems)
        });
        let currentThick = settings.get_int('crosshair-thickness');
        if (currentThick < 1) currentThick = 1;
        if (currentThick > 10) currentThick = 10;
        rowThick.set_selected(currentThick - 1);
        rowThick.connect('notify::selected', () => {
            settings.set_int('crosshair-thickness', rowThick.get_selected() + 1);
        });
        group.add(rowThick);

        // FPS
        const fpsValues = [10, 20, 25, 30, 40, 50, 60];
        const fpsItems = fpsValues.map(v => v.toString());
        const rowFps = new Adw.ComboRow({
            title: 'Update Rate (FPS)',
            subtitle: 'Higher is smoother, lower saves battery.',
            model: Gtk.StringList.new(fpsItems)
        });

        let currentFps = settings.get_int('update-fps');
        let fpsIndex = fpsValues.indexOf(currentFps);
        if (fpsIndex === -1) fpsIndex = 2; // Default to 25 (index 2)
        rowFps.set_selected(fpsIndex);

        rowFps.connect('notify::selected', () => {
            let selectedIndex = rowFps.get_selected();
            let selectedFps = fpsValues[selectedIndex];
            settings.set_int('update-fps', selectedFps);
        });
        group.add(rowFps);

        // Help & Support Group
        const helpGroup = new Adw.PreferencesGroup({ title: 'Information' });
        page.add(helpGroup);

        const rowHelp = new Adw.ActionRow({
            title: 'User Manual & Source Code',
            subtitle: 'Open the documentation page'
        });

        const url = this.metadata.url || 'https://github.com/example/cursor-crosshair';
        const linkButton = new Gtk.LinkButton({
            label: 'Open GitHub',
            uri: url,
            valign: Gtk.Align.CENTER
        });
        rowHelp.add_suffix(linkButton);
        helpGroup.add(rowHelp);

        window.add(page);
    }
}
