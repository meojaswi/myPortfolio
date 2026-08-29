---
title: 1.25x and the Case of the Wrong Zoom
date: 2026-08-29
category: technical field note
author: Ojaswi
updated: 2026-08-29
---

I shipped an update to my portfolio and noticed something weird almost immediately.

The production site looked noticeably more **zoomed in** than localhost.

Nothing had changed in the CSS. Same components, same Tailwind classes, same `max-width` — but somehow the layouts weren't the same.

## The symptom

I checked the computed styles on the same container in both environments.

Locally:

* `width: 1024px`
* `margin-left: 42.5px`
* `margin-right: 42.5px`

On production:

* `width: 887.2px`
* `margin-left: 0px`
* `margin-right: 0px`

The CSS was identical, so something else had to be different.

My first thought was: *okay, the browser must be giving the page a different viewport.*

So I opened the console and ran:

```js
window.innerWidth
window.devicePixelRatio
```

The results were interesting:

* **Localhost:** `innerWidth: 1109`, `devicePixelRatio: 1`
* **Production:** `innerWidth: 887`, `devicePixelRatio: 1.25`

And then the numbers basically gave it away:

`887 × 1.25 ≈ 1109`

So the browser was effectively working with the same physical screen, but the CSS viewport was different.

## Then it got confusing

I tried `Ctrl + 0` on production.

Nothing changed.

At that point I was pretty sure I had found some strange browser or deployment issue.

Turns out, I had the wrong mental model.

My monitor is configured with **125% OS display scaling**. So seeing:

```text
devicePixelRatio: 1.25
```

on production was completely normal.

Production wasn't zoomed in.

**My localhost was zoomed out.**

At some point, I had accidentally set localhost to **80% browser zoom**.

And the funny part is that the two settings were cancelling each other out:

```text
125% OS scaling × 80% browser zoom = 100%
```

So localhost reported:

```text
devicePixelRatio: 1
```

which looked completely normal.

It wasn't.

I had basically created a perfect little scaling illusion and then spent time debugging my CSS.

I checked the browser's per-site zoom settings:

```text
brave://settings/content/zoomLevels
```

And there it was.

`localhost` → **80%**

Mystery solved.

## But I actually liked the 80% layout

There was one problem.

After seeing the site at 80% zoom, I actually preferred it.

Everything felt a little tighter. More content fit on the screen and the overall layout felt more compact.

But I obviously couldn't rely on browser zoom for that. Zoom is a **user/browser setting**, so I can't just tell every visitor to open my portfolio at 80%.

I wanted the same visual result through the actual site styles.

Since the portfolio uses Tailwind and most of the sizing is based on `rem`, I could reproduce the effect by changing the root font size:

```css
html {
  font-size: 80%;
}
```

That gives me the compact look I liked without depending on whatever zoom level happens to be set in someone's browser.

## The part I'll remember

The interesting thing here wasn't really the CSS bug.

It was realizing that `devicePixelRatio` isn't simply:

> "Is the browser zoomed?"

It's affected by multiple layers of scaling, including **OS display scaling and browser zoom**.

So a value of:

```text
devicePixelRatio = 1
```

doesn't necessarily mean you're looking at a completely unscaled page.

Sometimes it just means two different scaling factors happened to cancel each other out.

In my case, the bug wasn't in production.

**I had accidentally been debugging against a localhost setup that was lying to me.**
