
## Code Style Guidelines

- 新代码或修改代码应该使用 **tailwind css v4 className**
- SRP: Keep files under ~700 LOC - extract helpers when larger
- DRY: Don't Repeat Yourself. Search for existing helpers before writing new ones.
- Performance: Avoid unnecessary re-calculations. Move the stable calculations out of the render function to avoid unnecessary repeated calculations. Should move these to the a related file or just out of the Component.

### Formatting & Linting

#### Formatting Rules (Biome + Prettier)

Read existing code and follow the style.

#### Linting

Run `npm run build` for linting.

## git commit guidelines

format：`feat(scope): #AI msg'`
