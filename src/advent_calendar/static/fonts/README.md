# Bundled fonts

## Symbols Nerd Font

`SymbolsNerdFont-Regular.woff2` is the [Nerd Fonts Symbols Only](https://github.com/ryanoasis/nerd-fonts)
font from release `v3.5.1`, converted from TTF to WOFF2 with `fonttools`.

It is used as a fallback for Nerd Font glyphs (Unicode private-use characters)
in door content. The font is loaded only when a page contains a character in
one of the ranges declared by the `@font-face` rule in `../../static/style.css`.

Licensed under the MIT License; see [LICENSE](LICENSE).

## Henny Penny

`HennyPenny-Regular.woff2` is the [Henny Penny](https://fonts.google.com/specimen/Henny+Penny)
display face, subset to the Latin ranges used by the app and converted from TTF
to WOFF2 with `fonttools`.

It is used for the large calendar heading, door numbers, and other display
labels. Licensed under the SIL Open Font License 1.1; see
[OFL-HennyPenny.txt](OFL-HennyPenny.txt).
