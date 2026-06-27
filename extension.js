import GLib from 'gi://GLib';
import St from 'gi://St';
import Clutter from 'gi://Clutter';
import { Extension } from 'resource:///org/gnome/shell/extensions/extension.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

export default class CrosshairExtension extends Extension {
    enable() {
        this._settings = this.getSettings();

        this._horz = new St.Widget({ 
            name: 'crosshair-horz',
            visible: false,
            reactive: false 
        });
        this._vert = new St.Widget({ 
            name: 'crosshair-vert',
            visible: false,
            reactive: false 
        });

        Main.uiGroup.add_child(this._horz);
        Main.uiGroup.add_child(this._vert);

        // 設定変更の監視
        this._settings.connect('changed::crosshair-color', this._updateStyle.bind(this));
        this._settings.connect('changed::crosshair-thickness', this._updateStyle.bind(this));
        this._settings.connect('changed::update-fps', this._restartLoop.bind(this));

        this._updateStyle();
        this._startLoop();
    }

    disable() {
        this._stopLoop();
        this._settings = null;

        if (this._horz) {
            Main.uiGroup.remove_child(this._horz);
            this._horz.destroy();
            this._horz = null;
        }
        if (this._vert) {
            Main.uiGroup.remove_child(this._vert);
            this._vert.destroy();
            this._vert = null;
        }
    }

    _startLoop() {
        this._stopLoop();
        
        let fps = this._settings.get_int('update-fps');
        if (fps <= 0) fps = 25; // fallback

        let interval = Math.floor(1000 / fps);

        this._updateLoop = GLib.timeout_add(GLib.PRIORITY_DEFAULT, interval, () => {
            this._updatePosition();
            return true;
        });
    }

    _stopLoop() {
        if (this._updateLoop) {
            GLib.source_remove(this._updateLoop);
            this._updateLoop = null;
        }
    }

    _restartLoop() {
        this._startLoop();
    }

    _updateStyle() {
        if (!this._horz || !this._vert) return;
        let color = this._settings.get_string('crosshair-color');
        let style = `background-color: ${color};`;
        this._horz.style = style;
        this._vert.style = style;
        this._thickness = this._settings.get_int('crosshair-thickness');
    }

    _updatePosition() {
        if (!this._horz || !this._vert) return;
        let [x, y] = global.get_pointer();
        let stageWidth = global.stage.width;
        let stageHeight = global.stage.height;
        let thick = this._thickness || 3;
        let offset = Math.floor(thick / 2);

        this._horz.set_position(0, y - offset);
        this._horz.set_size(stageWidth, thick);

        this._vert.set_position(x - offset, 0);
        this._vert.set_size(thick, stageHeight);
        
        if (!this._horz.visible) {
            this._horz.show();
            this._vert.show();
        }
    }
}
