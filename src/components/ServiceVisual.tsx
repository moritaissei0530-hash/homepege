/**
 * サービスカード上部のビジュアル（写真 ⇔ カスタムグラフィックのハイブリッド表示）
 *
 * ■ 写真への切り替え方
 *   public/images/services/ に「サービスID.拡張子」の写真を置くだけで、自動で写真表示に切り替わります。
 *   例）public/images/services/utm.jpg（ファイル名がIDと違う場合は下の IMAGE_NAMES に追加）
 *   対応する拡張子：jpg / jpeg / png / webp / avif（この順で探します）
 *   ※ 開発サーバーではページを再読み込みすると反映。本番はビルドし直すと反映されます。
 *
 * ■ 写真がない場合
 *   ネイビーのグラデーション＋グリッド＋アイコンバッジのグラフィックを表示します。
 *   写真が壊れている等で読み込みに失敗した場合も、BaseLayout のスクリプトがグラフィック表示に戻します。
 *
 * スタイルは src/styles/global.css の「サービスビジュアル」を参照。
 */
import fs from 'node:fs';
import path from 'node:path';
import {
  Cctv,
  Globe,
  Network,
  PhoneCall,
  Printer,
  Server,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

/** サービスID → アイコンと英語ラベル。サービスを増やすときはここに追加 */
const VISUALS: Record<string, { icon: LucideIcon; label: string }> = {
  utm: { icon: ShieldCheck, label: 'NETWORK SECURITY' },
  switch: { icon: Network, label: 'SECURE SWITCHING' },
  oa: { icon: Printer, label: 'OFFICE MFP' },
  // ↓ 現在サイトに未掲載のサービス用（追加時にそのまま使えるよう用意）
  server: { icon: Server, label: 'SERVER & CLOUD' },
  camera: { icon: Cctv, label: 'SURVEILLANCE' },
  phone: { icon: PhoneCall, label: 'BUSINESS PHONE' },
  web: { icon: Globe, label: 'WEB PRODUCTION' },
  support: { icon: Wrench, label: 'IT SUPPORT' },
};
const FALLBACK = { icon: Wrench, label: 'IT SOLUTION' };

/** サービスIDと写真のファイル名が違うときの対応表（例：oa → mfp.jpg） */
const IMAGE_NAMES: Record<string, string> = {
  oa: 'mfp',
};

const IMAGE_DIR = path.join(process.cwd(), 'public', 'images', 'services');
const EXTENSIONS = ['jpg', 'jpeg', 'png', 'webp', 'avif'];

/** public/images/services/{id}.{ext} があればそのURLを返す（ビルド時に判定） */
function findImage(id: string): string | null {
  const name = IMAGE_NAMES[id] ?? id;
  for (const ext of EXTENSIONS) {
    if (fs.existsSync(path.join(IMAGE_DIR, `${name}.${ext}`))) return `/images/services/${name}.${ext}`;
  }
  return null;
}

interface Props {
  /** サービスID（src/data/services.ts の id と同じ） */
  id: string;
  /** 写真の代替テキスト（サービス名など） */
  alt: string;
}

export default function ServiceVisual({ id, alt }: Props) {
  const { icon: Icon, label } = VISUALS[id] ?? FALLBACK;
  const src = findImage(id);

  return (
    <div className="svc-visual">
      {/* 写真の有無にかかわらずグラフィックを下に敷いておく（写真の読み込み失敗時に見えるように） */}
      <div className="svc-visual__art" aria-hidden="true">
        <span className="svc-visual__badge">
          <Icon size={40} strokeWidth={1.5} />
        </span>
        <span className="svc-visual__label">{label}</span>
      </div>
      {src && <img className="svc-visual__img" src={src} alt={alt} loading="lazy" decoding="async" />}
    </div>
  );
}
