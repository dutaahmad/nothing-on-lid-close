import {QuickToggle, SystemIndicator} from 'resource:///org/gnome/shell/ui/quickSettings.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import GObject from 'gi://GObject';
import Gio from 'gi://Gio';

const KEY = 'org.gnome.settings-daemon.plugins.power';

const LidIndicator = GObject.registerClass(
class LidIndicator extends SystemIndicator {
    _init() {
        super._init();

        this._toggle = new QuickToggle({
            title: _('Lid Close'),
            subtitle: _('Sleep'),
            iconName: 'computer-symbolic',
            toggleMode: true,
        });

        try {
            this._settings = new Gio.Settings({schema_id: KEY});
        } catch (e) {
            log('LidSwitch: no schema');
            this._settings = null;
            return;
        }

        this._sync();

        this._toggle.connect('clicked', () => {
            if (!this._settings)
                return;
            const cur = this._settings.get_string('lid-close-ac-action');
            const next = cur === 'suspend' ? 'nothing' : 'suspend';
            this._settings.set_string('lid-close-ac-action', next);
            this._settings.set_string('lid-close-battery-action', next);
            this._sync();
        });

        this._signalId = this._settings.connect('changed::lid-close-ac-action', () => {
            this._sync();
        });

        this.quickSettingsItems.push(this._toggle);
    }

    _sync() {
        if (!this._settings)
            return;
        const s = this._settings.get_string('lid-close-ac-action');
        this._toggle.checked = s === 'nothing';
        this._toggle.subtitle = s === 'nothing' ? _('Active') : _('Sleep');
    }
});

export default class LidSwitchExtension {
    enable() {
        this._indicator = new LidIndicator();
        Main.panel.statusArea.quickSettings.addExternalIndicator(this._indicator);
    }

    disable() {
        if (this._indicator) {
            if (this._indicator._signalId && this._indicator._settings)
                this._indicator._settings.disconnect(this._indicator._signalId);
            this._indicator.destroy();
        }
        this._indicator = null;
    }
}
