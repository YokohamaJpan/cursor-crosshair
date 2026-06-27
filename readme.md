# Cursor Crosshair – Accessibility Crosshair Overlay
# カーソル・クロスヘア – アクセシビリティ用十字線オーバーレイ

> [!IMPORTANT]
> **This extension runs ONLY in the X11 environment. Wayland is NOT supported.**  
> **本拡張機能は X11環境でのみ動作します。Wayland環境では動作しません。**

This is a GNOME Shell extension that displays a crosshair at the mouse pointer to improve pointer visibility.  
It is designed specifically for **Ubuntu 24.04 (GNOME 46/47, X11)** and relies on Ubuntu’s accessibility behavior.

この拡張機能は、マウスポインタ位置に十字線を表示し、ポインタの視認性を向上させるための GNOME シェル拡張です。  
**Ubuntu 24.04（GNOME 46/47, X11）専用**であり、Ubuntu のアクセシビリティ機能の挙動に依存しています。

---

## ⚠ Environment Requirements / 動作環境

- **X11 Session ONLY / X11環境専用 (Wayland 非対応)**
- Ubuntu 24.04  
- GNOME Shell 46 / 47  
- Ubuntu アクセシビリティ機能  
  **「ホバークリック（Hover Click）」を有効にすること**

The extension updates correctly only when Hover Click is enabled.  
ホバークリックを有効にしないと十字線が正しく追従しません。

---

## ⚙ Build & Installation / ビルドとインストール方法

This project contains a `Makefile` to make development, installation, and packaging easy.  
開発、インストール、パッケージングを容易にするための `Makefile` が用意されています。

### 1. Install locally / ローカル環境へのインストール
To copy files and compile GSettings schemas in the extension directory:  
ファイルを拡張機能ディレクトリにコピーし、スキーマをコンパイルします：
```bash
make install
```

### 2. Uninstall / アンインストール
To remove the locally installed extension:  
インストールした拡張機能を削除します：
```bash
make uninstall
```

### 3. Package / 配布用パッケージの作成
To compile schemas and compress the extension into a ZIP file (`cursor-crosshair@MSK-Bridge.zip`) ready for uploading to extensions.gnome.org:  
配布用のZIPファイルを作成します：
```bash
make pack
```

### 4. Clean / クリーニング
To clean temporary files and built packages:  
生成されたファイルを削除します：
```bash
make clean
```

---

## 🔧 Enable / Disable & Settings / 有効化と設定

### Enable / 有効化
```bash
gnome-extensions enable cursor-crosshair@MSK-Bridge
```

### Disable / 無効化
```bash
gnome-extensions disable cursor-crosshair@MSK-Bridge
```

### Open Preferences / 設定画面を開く
```bash
gnome-extensions prefs cursor-crosshair@MSK-Bridge
```

### Check status / 状態を確認
```bash
gnome-extensions info cursor-crosshair@MSK-Bridge
```

---

## 🔄 Restart GNOME Shell / GNOME Shell の再起動
If changes are made to the extension source code, restart GNOME Shell to reload (X11 only):  
ソースコードを変更した場合は、以下を実行して GNOME Shell を再起動し反映させてください：  
`Alt + F2` → `r` → `Enter`

---

## 🎨 Customization / カスタマイズ

Preferences can be customized via the settings GUI window (accessible via `gnome-extensions prefs` or the Extensions App):  
線の色、太さ、描画更新頻度（FPS）は設定GUI画面から変更可能です。

- **Color (色)**: Change crosshair color.
- **Thickness (太さ)**: 1px - 10px.
- **Update Rate (FPS)**: 10 - 60 FPS (Higher is smoother, lower saves battery).

---

## 📘 License / ライセンス

This project is licensed under the MIT License - see the [LICENSE](file:///home/sk/MyProject/cursor-crosshair/LICENSE) file for details.  
本プロジェクトはMITライセンスで提供されています。

---

Thank you for using this accessibility tool.  
アクセシビリティ向上のためのこのツールを使っていただき、ありがとうございます。
