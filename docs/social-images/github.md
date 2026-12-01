<!-- Generated from specs/social-images/github.json by scripts/build.ts. Do not edit. -->
# GitHub - images

Last verified: 2026-12-01. Source of truth: `specs/social-images/github.json`.

- GitHub generates the og:image for repository pages itself. Set the image in Settings > Social preview; no meta tags are needed.
- Profile README images follow normal Markdown image rules and have no dedicated size spec.

## Repository social preview (`repo-social-preview`)

| Field | Value |
|---|---|
| Kind | share-preview |
| Size | 1280x640 (2:1) |
| Size range | min 640x320 |
| Max file size | 1 MB |
| Accepted formats | png, jpg, gif |
| Export | png, srgb, strip metadata |
| Safe zone insets (ref 1280x640, empirical) | top 80 px (12.5%), bottom 80 px (12.5%), left 80 px (6.3%), right 80 px (6.3%) |
| Safe area rect | x=80 y=80 w=1120 h=480 |
| Sources | [1] [2] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/github-repo-social-preview.sh`

```sh
magick input.jpg -auto-orient -resize '1280x640^' -background none -gravity center -extent 1280x640 -colorspace sRGB -strip -define png:compression-level=9 output.png
```

Sharp: `applyPreset(sharp(input), 'github/repo-social-preview')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(1280, 640, { fit: 'cover' }).toColourspace('srgb').png({"compressionLevel":9}).toFile('output.png')
```

- Official: PNG, JPG or GIF under 1 MB; at least 640x320, 1280x640 for best display.
- Only public repositories can share the image. Without a custom image, links show an auto-generated card with the owner avatar.
- PNG transparency is supported, which helps on dark-mode platforms; check how it looks on light and dark backgrounds and on platforms without transparency.
- PNG keeps text sharp; switch to JPEG only if a photo pushes the file over 1 MB.
- GitHub's Repo Card Template asks for a 40pt border around important details (80 px at 1280x640) so nothing gets cropped.

## Profile picture (user or organization) (`profile-picture`)

| Field | Value |
|---|---|
| Kind | profile-photo |
| Size | 500x500 (1:1) |
| Max file size | 1 MB |
| Accepted formats | png, jpg, gif |
| Export | png, srgb, strip metadata |
| Display crops | Profile page and avatars (circle for users, rounded square for organizations): 1:1 |
| Sources | [3] [4] |

ImageMagick (fill + crop). Script with fit mode: `presets/images/github-profile-picture.sh`

```sh
magick input.jpg -auto-orient -resize '500x500^' -background none -gravity center -extent 500x500 -colorspace sRGB -strip -define png:compression-level=9 output.png
```

Sharp: `applyPreset(sharp(input), 'github/profile-picture')` from `presets/sharp/presets.mjs`, or:

```js
await sharp('input.jpg').rotate().resize(500, 500, { fit: 'cover' }).toColourspace('srgb').png({"compressionLevel":9}).toFile('output.png')
```

- The current github.com docs explain how to upload a picture but publish no size or format limits.
- PNG, JPG or GIF under 1 MB and about 500x500 come from the GitHub Enterprise Server 2.20 docs, discontinued in 2021; verify before relying on them.
- Without an uploaded picture, GitHub shows a generated identicon.

## Sources

1. [Customizing your repository's social media preview - GitHub Docs](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview) - official, accessed 2026-12-01
2. [Repo Card Template (GitHub social preview template image, guides measured by contributors)](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview) - empirical, accessed 2026-12-01
3. [Personalizing your profile - GitHub Enterprise Server 2.20 Docs (discontinued)](https://docs.github.com/en/enterprise-server@2.20/github/setting-up-and-managing-your-github-profile/personalizing-your-profile) - official, accessed 2026-12-01
4. [Personalize your profile - GitHub Docs](https://docs.github.com/en/account-and-profile/tutorials/personalize-your-profile) - official, accessed 2026-12-01
