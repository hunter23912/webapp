# 记录 web 学习历程

## `jQuery`使用手册

### 使用方式：

- 在`<head>`元素中添加：
  `https://code.jquery.com/jquery-3.7.1.min.js`
- 下载到本地使用

### 选择器

`$(selector)` 例如：

```javascript
$(`div`);
$(`.big-div`);
$(`div > p`);
```

`selector`选择方式类似于 css 选择器。

### 事件

- click 点击事件

  - `$(selector).on(event, func)`绑定事件
  - `$(selector).off(event, func)`删除事件
  - 当存在多个相同类型的事件触发函数时，可以通过`click.name`来区分

    ```javascript
    let $div = $(`div`);

    // 第一种
    $div.on("click", (e) => {
      console.log(e);
      $div.off("click"); // 解绑事件
    });

    // 第二种
    $div.click((e) => {
      console.log(e);
    });

    // 根据名称进行对应的解绑
    $div.on("click.name1", (e) => {
      console.log(e);
      $div.off("click.name1"); // 解绑对应名称的事件
    });
    ```

    - 在事件触发的函数中的`return false`等价于同时执行：

      - `e.stopPropagation()`:阻止事件向上传递
      - `e.preventDefault()`:阻止事件的默认行为
      - `return false`:等价于上面两个：阻止向上传递并阻断默认行为

### 元素的隐藏与展现

- `$A.hide(1000)` 时间参数
- `$A.show()`
- `$A.fadeIn()`
- `$A.fadeOut()`

### 元素的添加、删除

- `$(`<div><span>新建的标签</span></div>`)`:构造一个`jQuery`对象
- `$A.append($B)`:将`$B`添加到`$A`的末尾
- `$A.prepend($B)`:将`$B`添加到`$A`的开头
- `$A.remove()`:删除`$A`
- `$A.empty()`:清除`$A`的所有儿子

### 元素类的添加与删除

- `$A.addClass(clasname)`:添加样式
- `$A.removeClass(clasname)`:删除样式
- `$A.hasClass(clasname)`:添加样式

### 对 CSS 的操作

- `$A.css("background-color")`:获取某个 CSS 属性
- `$A.css("background-color", "yellow")`:设置某个 CSS 属性

```javascript
$A.css({
"background-color": yellow
width: "200px"
})
```

同时设置多个 CSS 属性

### 对标签属性操作

- `$(`div`).attr('id')`:获取属性
- `$(`div`).attr('id', 'ID')`:设置属性
- `$div.text()`:获取、修改文本内容
- `$div.html()`:获取、修改 HTML 内容
- `$div.val()`:获取、修改值，常用于 `input`

### 查找

- `$(selector).parent(filter)`:查找父元素
- `$(selector).parents(filter)`:查找所有祖先元素
- `$(selector).children(filter)`:在所有子元素中查找
- `$(selector).find(filter)`:在所有后代元素中查找

### 设置定时器

- `setInterval`:设置周期事件
- `clearInterval`:取消周期事件
- `setTimeout`:设置定时器
- `clearTimeout`:取消定时器

### 渲染函数

`requestAnimationFrame(func)`会在下次浏览器刷新页面前执行一次，会调用递归算法使其每秒执行 60 次 func 函数，调用时会传入一个参数，表示该函数执行的时间戳，单位毫秒。

```javascript
let step = (timestamp) => {
  let $div = $(`.div-frame`);
  $div.style.width = $div.clientWidth + 1 = 'px';
  requestAnimationFrame(step);
}

requestAnimationFrame(step);
```

### localStorage（浏览器前端存储）

- `set(key, value)`:设置本地存储
- `setItem(key, value)`: 插入
- `getItem(key)`: 查找
- `removeItem(key)`: 删除
- `clear()`: 清空

### Date 日期表示

- `new Date()` 现在时刻
- 两个`Date()`对象实例的差值为毫秒数
- `Date().toLocaleTimeString()`返回本地计算机上的时间

- `getDay()` 返回星期
- `getDate()` 返回日
- `getMonth()` 返回月
- `getFullYear()` 返回年份
- `getHours()` 返回小时
- `getMinutes()` 返回分钟
- `getSeconds()` 返回秒
- `getMilliseconds()` 返回星期

### WebSocket 协议

- `new WebSocket('ws://localhost:8080');` 建立 ws 连接
- `send` 向服务器发送一个字符串，一般用 JSON 将传入的对象序列化为字符串
- `onopen` 类似于`onclick`，当连接建立时触发
- `onmessage` 当从服务器端接收到消息时触发
- `close` 关闭连接
- `onclose` 当连接关闭后触发

### window 接口

- `window.open('https://www.acwing.com')`在新标签页打开页面
- `location.reload()`刷新页面
- `location.href = 'https://www.acwing.com'`在当前标签页打开页面

### canvas 画布

```javascript
let ctx = canvas.getContext("2d");
ctx.fillStyle = "rgb(200,0,0)"; // 画填充
ctx.strokeStyle = "rgb(200, 0, 0)"; // 画边框
ctx.fillRect(10, 10, 55, 50);
```
