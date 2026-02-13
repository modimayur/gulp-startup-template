import gulp from 'gulp';
import fileInclude from 'gulp-file-include';
import postcss from 'gulp-postcss';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';
import cssnano from 'cssnano';
import browserSync from 'browser-sync';
import { deleteAsync } from 'del';
import sourcemaps from 'gulp-sourcemaps';
import terser from 'gulp-terser';
import cleanCss from 'gulp-clean-css';
import imagemin from 'gulp-imagemin';

const bs = browserSync.create();

// Paths
const paths = {
    html: {
        src: 'src/html/*.html',
        dest: 'dist/',
        watch: 'src/html/**/*.html'
    },
    styles: {
        src: 'src/assets/css/main.css',
        dest: 'dist/assets/css/',
        watch: 'src/assets/css/**/*.css'
    },
    scripts: {
        src: 'src/assets/js/**/*.js',
        dest: 'dist/assets/js/',
        watch: 'src/assets/js/**/*.js'
    },
    images: {
        src: 'src/assets/images/**/*',
        dest: 'dist/assets/images/',
        watch: 'src/assets/images/**/*'
    }
};

// Clean Dist
export const clean = () => deleteAsync(['dist']);

// HTML Task
export const html = () => {
    return gulp.src(paths.html.src)
        .pipe(fileInclude({
            prefix: '@@',
            basepath: '@file'
        }))
        .pipe(gulp.dest(paths.html.dest))
        .pipe(bs.stream());
};

// Styles Task
export const styles = () => {
    const plugins = [
        tailwindcss(),
        autoprefixer(),
    ];

    if (process.env.NODE_ENV === 'production') {
        plugins.push(cssnano());
    }

    return gulp.src(paths.styles.src)
        .pipe(sourcemaps.init())
        .pipe(postcss(plugins))
        .pipe(cleanCss())
        .pipe(sourcemaps.write('.'))
        .pipe(gulp.dest(paths.styles.dest))
        .pipe(bs.stream());
};

// Scripts Task
export const scripts = () => {
    return gulp.src(paths.scripts.src)
        .pipe(sourcemaps.init())
        .pipe(terser())
        .pipe(sourcemaps.write('.'))
        .pipe(gulp.dest(paths.scripts.dest))
        .pipe(bs.stream());
};

// Images Task
export const images = () => {
    return gulp.src(paths.images.src)
        .pipe(imagemin())
        .pipe(gulp.dest(paths.images.dest));
};

// Watch Task
export const watch = () => {
    bs.init({
        server: {
            baseDir: "./dist"
        }
    });

    gulp.watch(paths.html.watch, html);
    gulp.watch(paths.styles.watch, styles); // Watch all CSS files, including Tailwind config if needed manually
    gulp.watch('tailwind.config.js', styles); // Recompile CSS when tailwind config changes
    gulp.watch(paths.scripts.watch, scripts);
    gulp.watch(paths.images.watch, images);
};

// Build Task
export const build = gulp.series(
    clean,
    gulp.parallel(html, styles, scripts, images)
);

// Default Task (Dev)
export default gulp.series(
    clean,
    gulp.parallel(html, styles, scripts, images),
    watch
);
