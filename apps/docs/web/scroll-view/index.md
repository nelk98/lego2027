# ScrollView 滚动区域

浮层滚动条保留内容宽度。给外框设置高度、最大高度或受约束的弹性布局。靠近边缘的控件可在内容内侧留白，避免被滑块遮挡。

## 滚动长内容

沿用 OverlayScrollbars 2.15.1 的普通元素滚动场景。Lego 固定实际视口，使用主题色，并开启点击轨道跳转。试试滚轮、拖动滑块，或按 Tab 聚焦后用 PageDown 翻页。

<ReactDemo name="scroll-view" example="demo" key="scroll-view-demo">

<<< ./demo.tsx

</ReactDemo>

## 触底追加

向下进入距底部 40 像素的范围时追加一页。追加后如果当前位置已离开区间，再次滚到底会继续加载。内容不足一屏或追加后仍在区间内时不会自动补页。异步请求应自行防止并发并处理失败重试。

<ReactDemo name="scroll-view" example="paging" key="scroll-view-paging">

<<< ./paging.tsx

</ReactDemo>

## API

| 属性                  | 类型                                                     | 默认值      | 说明                                                                                       |
| --------------------- | -------------------------------------------------------- | ----------- | ------------------------------------------------------------------------------------------ |
| `children`            | `ReactNode`                                              | —           | 滚动内容                                                                                   |
| `className` / `style` | `string` / `CSSProperties`                               | —           | 设置外框                                                                                   |
| `trigger`             | `'always' \| 'hover'`                                    | always      | 溢出时常显或移出后自动隐藏。无悬停能力或区域内有焦点时常显                                 |
| `overflow`            | `{ x?: 'scroll' \| 'hidden', y?: 'scroll' \| 'hidden' }` | 双轴 scroll | 可分别关闭某个方向的用户滚动，移除配置恢复默认                                             |
| `lowerThreshold`      | `number`                                                 | 150         | 距底部像素数，含边界。负数按 0，非有限值按 150                                             |
| `onScrollToLower`     | `() => void`                                             | —           | 仅传入回调且允许纵向滚动时检测。向下滚入区间触发一次，离开后可再次触发。程序滚动也参与检测 |
| `onScroll`            | `UIEventHandler<HTMLDivElement>`                         | —           | currentTarget 为实际滚动区                                                                 |
| `ref`                 | `Ref<HTMLDivElement>`                                    | —           | 实际滚动区，支持 scrollTo、scrollBy 和 focus                                               |
| `aria-label`          | `string`                                                 | 滚动区域    | 建议按内容命名，也可使用 aria-labelledby                                                   |

其他 div 属性作用于实际滚动区，默认 `role="region"` 和 `tabIndex={0}`。组件不做列表虚拟化。
