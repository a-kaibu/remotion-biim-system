# remotion-biim-system

Remotion で BIIM システム風の解説動画を作るためのテンプレートです。

## Commands

```console
pnpm install
pnpm dev
pnpm lint
pnpm remotion render BiimTemplate out/biim-template.mp4
```

## Edit points

- Composition: `src/Composition.tsx`
- Layout registration: `src/Root.tsx`
- Visual style: `src/index.css`

## Layout

- 左上: 16:9 の映像エリア
- 右上: タイマーや区間表を自分で入れるための空白枠
- 左下: アイコン用の空白スペース
- 右下: 字幕用の黒背景・白枠の吹き出し

## How to use

### 1. 映像を入れる

`src/Composition.tsx` の `.biim-game-card` の中身を Remotion の `<Video>` などに置き換えます。

```tsx
import { staticFile, Video } from "remotion";

<Video
  src={staticFile("gameplay.mp4")}
  className="biim-video"
/>
```

CSS 側に以下を追加すると、16:9 の映像エリア内に収まります。

```css
.biim-video {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
```

映像を枠いっぱいに切り抜きたい場合は `object-fit: cover;` に変更してください。

### 2. 右上の枠を使う

`src/Composition.tsx` の以下の空要素に、自分でタイマーや区間表を入れます。

```tsx
<div className="biim-timer" />
<div className="biim-panel" />
```

### 3. 左下のアイコンを入れる

左下は枠なしの空白スペースです。必要なら `biim-icon-space` の中に画像を入れます。

```tsx
import { Img, staticFile } from "remotion";

<div className="biim-icon-space">
  <Img src={staticFile("icon.png")} className="biim-icon-image" />
</div>
```

### 4. 字幕を入れる

`BiimTemplate` の `commentary` prop に文字列配列を渡すと、右下の字幕枠に表示されます。

```tsx
<Composition
  id="BiimTemplate"
  component={BiimTemplate}
  durationInFrames={180}
  fps={30}
  width={1280}
  height={720}
  defaultProps={{
    commentary: ["ここに解説文を入れます。"],
  }}
/>
```
