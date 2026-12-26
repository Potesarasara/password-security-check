// 全5キャラクターのイラスト画像（Lv.1〜Lv.5）
const CHARACTER_IMAGE_ALT = {
  1: 'Lv.1 鉄壁セキュリティマスター',
  2: 'Lv.2 スキありわんこ',
  3: 'Lv.3 なまけたナマケモノ',
  4: 'Lv.4 ハプニングペンギン',
  5: 'Lv.5 乗っ取られ鬼',
};

function getCharacterSvg(level) {
  const safeLevel = level >= 1 && level <= 5 ? level : 5;
  const altText = CHARACTER_IMAGE_ALT[safeLevel] || '診断キャラクター';
  return `<img src="images/char-lv${safeLevel}.png" alt="${altText}" class="char-img" />`;
}
