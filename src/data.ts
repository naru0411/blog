export interface Post {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  imageUrl: string;
}

export const posts: Post[] = [
  {
    id: '1',
    title: '未来を形作るWebデザインのトレンド',
    excerpt: '2026年、Webデザインはガラスモーフィズムからさらに進化し、より没入感のある体験へとシフトしています。',
    content: `
      Webデザインの世界は常に変化しています。かつてはフラットデザインが主流でしたが、今や私たちは「奥行き」と「透明感」をより重視するようになりました。

      ### ガラスモーフィズムの進化
      単なる透明な背景ではなく、光の拡散や複雑なぼかし効果を組み合わせることで、インターフェースに物理的な存在感を与えます。

      ### AIによる動的なデザイン
      ユーザーの行動や好みに合わせて、リアルタイムでレイアウトや配色が最適化される時代が来ています。
    `,
    date: '2026.01.19',
    author: 'Admin',
    imageUrl: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '2',
    title: 'React 19の新機能とパフォーマンス',
    excerpt: '最新のReactがもたらす開発体験の向上と、サーバーコンポーネントの真の力について探ります。',
    content: `
      React 19は、私たちに新しい可能性を提示しました。特にコンパイラの導入は、手動でのメモ化という煩わしさから開発者を解放します。

      ### 手動メモ化からの解放
      useMemoやuseCallbackを多用せずとも、Reactが賢くレンダリングを最適化してくれます。

      ### Server Components
      クライアント側のJavaScriptを削減し、LCP（Largest Contentful Paint）を劇的に改善することが可能です。
    `,
    date: '2026.01.15',
    author: 'Tech Guru',
    imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '3',
    title: 'プレミアムなUIを生むタイポグラフィの法則',
    excerpt: '美しいインターフェースの8割はフォントで決まる。視覚的な階層構造を作るための秘訣。',
    content: `
      デザインにおいて、文字は情報を伝えるだけでなく、感情を揺さぶる要素です。

      ### ウェイトの対比
      大胆な太字のタイトルと、読みやすく繊細な本文のコントラストが、洗練された印象を与えます。

      ### 行間と余白
      「呼吸するスペース」を意識した余白の設定が、ユーザーの読みやすさを左右します。
    `,
    date: '2026.01.10',
    author: 'Design Lead',
    imageUrl: 'https://images.unsplash.com/photo-1517148815978-75f636d93c44?auto=format&fit=crop&w=800&q=80'
  }
];
