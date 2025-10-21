# Next.js to Vite Migration Notes

## ✅ Successfully Migrated Features

### Environment Variables
- **Next.js**: `process.env.NEXT_PUBLIC_*`
- **Vite**: `import.meta.env.VITE_*`
- **Status**: ✅ **Complete** - All components updated

### SASS Support
- **Next.js**: `sassOptions` with `SassAlias`
- **Vite**: `css.preprocessorOptions.sass` + `resolve.alias`
- **Status**: ✅ **Migrated** - Aliases and options configured

### Path Aliases
- **Next.js**: Built-in support
- **Vite**: `resolve.alias` configuration
- **Status**: ✅ **Migrated** - `@` alias configured

### Headers & CORS
- **Next.js**: `headers()` function
- **Vite**: `server.headers` (development only)
- **Status**: ⚠️ **Limited** - Only works in development mode

### API Routes & Rewrites
- **Next.js**: `rewrites()` function
- **Vite**: `server.proxy` (development only)
- **Status**: ⚠️ **Limited** - Only works in development mode

## ❌ Features Requiring Alternative Solutions

### 1. i18n Configuration
**Next.js**: Built-in `i18n` config
```javascript
i18n: {
  locales: ['en'],
  defaultLocale: 'en',
}
```

**Vite Solution**: Use external library
- **Recommended**: `next-intl` (already in use) or `react-i18next`
- **Action Required**: Configure i18n library in app setup

### 2. Image Optimization
**Next.js**: Built-in `images` config
```javascript
images: {
  dangerouslyAllowSVG: true,
  remotePatterns: [...]
}
```

**Vite Solutions**:
- **Option A**: Use `vite-plugin-imagemin` for build-time optimization
- **Option B**: Use `@sitecore-content-sdk/tanstack` `TanstackImage` component
- **Option C**: Manual image handling with `vite-plugin-static-copy`

### 3. API Routes
**Next.js**: `pages/api/` directory
**Vite Solution**: Use TanStack Start API routes
- **Current**: `src/routes/api/` (already exists)
- **Status**: ✅ **Already configured**

### 4. Webpack Customization
**Next.js**: Custom webpack loader for component props
```javascript
webpack: (config, options) => {
  config.module.rules.unshift({
    test: /src\\components\\.*\.tsx$/,
    use: ['@sitecore-content-sdk\\nextjs\\component-props-loader'],
  });
}
```

**Vite Solution**: Custom plugin or alternative approach
- **Option A**: Create custom Vite plugin
- **Option B**: Use build-time code transformation
- **Option C**: Handle component props differently

### 5. Production Headers & Rewrites
**Next.js**: Works in production
**Vite**: Only works in development

**Solutions**:
- **Option A**: Use TanStack Start middleware
- **Option B**: Use reverse proxy (nginx, Cloudflare)
- **Option C**: Use hosting platform features

## 🚀 Next Steps

### Immediate Actions Required

1. **Install Required Dependencies**
   ```bash
   npm install @vitejs/plugin-react
   npm install vite-plugin-sass-alias
   ```

2. **Update Package Scripts**
   ```json
   {
     "scripts": {
       "dev": "vite",
       "build": "vite build",
       "preview": "vite preview"
     }
   }
   ```

3. **Handle Image Optimization**
   - Decide on image optimization strategy
   - Update components to use chosen solution

4. **Configure i18n**
   - Set up i18n library configuration
   - Update routing to handle locales

5. **Production Headers/Rewrites**
   - Implement production solution for headers and rewrites
   - Consider TanStack Start middleware or reverse proxy

### Testing Checklist

- [ ] Development server starts without errors
- [ ] SASS compilation works
- [ ] Path aliases resolve correctly
- [ ] API routes function properly
- [ ] Image components render correctly
- [ ] i18n functionality works
- [ ] Build process completes successfully

## 📝 Notes

- The current `vite.config.js` provides a solid foundation
- Some features are development-only and need production alternatives
- TanStack Start provides additional capabilities for production needs
- Consider using a reverse proxy for production headers/rewrites
