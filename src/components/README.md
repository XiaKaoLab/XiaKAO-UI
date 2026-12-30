# 组件

从 `@xiakaolab/ui` 导入，放在 `UiProvider` 内。各组件对外导出同名加 `Props` 的属性类型，例如 `SelectMenuProps`。

| 组件 | 使用方式 |
| --- | --- |
| `Button` | `variant` 可取 `primary`、`neutral`、`danger`。提交中设置 `loading` 可禁用重复点击。 |
| `IconButton` | 传入 `label` 和 `icon`。切换型按钮提供 `selected`。 |
| `Capsule` | 用 `label` 命名一组工具，内容通过 `children` 传入。 |
| `InfoCapsule` | 只读状态。使用 `tone` 指定 `neutral`、`accent`、`success`、`warning` 或 `danger`，文字写明当前状态。 |
| `ModeSwitch` | 适合少量互斥选项。使用方向键或 Home、End 切换，会跳过禁用项。 |
| `SelectMenu` | 在入口下方展开单选列表。方向键、Home 和 End 移动焦点，Enter 或空格选择，Esc 收起。 |
| `ProgressMeter` | `value` 是百分数，显示范围为 0 到 100。零值显示 0%，`null` 或非有限数显示“进度未知”，进度条不设置数值。 |
| `Dialog` | 传入 `open`、`title` 和 `onOpenChange`，用原生 `dialog` 管理焦点。点击遮罩或关闭按钮、按 Esc 可请求关闭，点击内部留白保持打开。 |
| `RobotTool` | 传入 `tool` 图标和 `toolLabel` 名称，可用 `size` 等比缩放。 |

两个选择器共用 `label`、`value`、`options` 和 `onChange(value)`。每项提供唯一字符串 `value`、可读 `label` 和可选的 `disabled`。需要等待外部确认时，调用方保留已确认值，等待期间可将菜单设为 `busy`。
