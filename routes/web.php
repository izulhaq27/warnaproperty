<?php

use App\Http\Controllers\Admin\ArticleCategoryController;
use App\Http\Controllers\Admin\ArticleController;
use App\Http\Controllers\Admin\CompanyStatController;
use App\Http\Controllers\Admin\ContactMessageController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\FaqController;
use App\Http\Controllers\Admin\FeatureController;
use App\Http\Controllers\Admin\GalleryImageController;
use App\Http\Controllers\Admin\HouseTypeController;
use App\Http\Controllers\Admin\KprStepController;
use App\Http\Controllers\Admin\PageController;
use App\Http\Controllers\Admin\ProjectController;
use App\Http\Controllers\Admin\SettingController;
use App\Http\Controllers\Admin\SocialLinkController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Site\AboutPageController;
use App\Http\Controllers\Site\FaqPageController;
use App\Http\Controllers\Site\HomeController;
use App\Http\Controllers\Site\PropertyCatalogController;
use App\Http\Controllers\Site\ArticlePageController;
use App\Http\Controllers\Site\SitemapController;
use App\Http\Controllers\Site\StaticPageController;
use App\Http\Middleware\EnsureUserHasRole;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Halaman publik
|--------------------------------------------------------------------------
*/
Route::get('/', HomeController::class)->name('home');
Route::get('/properti', PropertyCatalogController::class)->name('site.properties');
Route::get('/tentang-kami', AboutPageController::class)->name('site.about');
Route::get('/faq', FaqPageController::class)->name('site.faq');
Route::get('/artikel/{slug}', [ArticlePageController::class, 'show'])->name('site.article');
Route::get('/halaman/{slug}', [StaticPageController::class, 'show'])->name('site.page');
Route::get('/sitemap.xml', SitemapController::class)->name('site.sitemap');

// Breeze mengarahkan user ke /dashboard setelah login; kita teruskan ke dashboard admin.
Route::get('/dashboard', fn () => redirect()->route('admin.dashboard'))
    ->middleware('auth')
    ->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

/*
|--------------------------------------------------------------------------
| Dashboard admin
|--------------------------------------------------------------------------
| admin & editor : semua modul konten
| admin saja     : pengaturan situs dan pengguna
*/
Route::middleware(['auth', EnsureUserHasRole::class . ':admin,editor'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {
        Route::get('/', [DashboardController::class, 'index'])->name('dashboard');

        Route::resource('proyek', ProjectController::class)
            ->except('show')
            ->parameters(['proyek' => 'project'])
            ->names('projects');

        Route::resource('tipe-rumah', HouseTypeController::class)
            ->except('show')
            ->parameters(['tipe-rumah' => 'houseType'])
            ->names('house-types');

        Route::delete('galeri/{galleryImage}', [GalleryImageController::class, 'destroy'])
            ->name('gallery.destroy');
        Route::put('galeri/{galleryImage}', [GalleryImageController::class, 'update'])
            ->name('gallery.update');

        Route::resource('artikel', ArticleController::class)
            ->except('show')
            ->parameters(['artikel' => 'article'])
            ->names('articles');

        Route::resource('kategori-artikel', ArticleCategoryController::class)
            ->only(['index', 'store', 'update', 'destroy'])
            ->parameters(['kategori-artikel' => 'articleCategory'])
            ->names('article-categories');

        // Kotak masuk pesan dari form kontak
        Route::resource('pesan-masuk', ContactMessageController::class)
            ->only(['index', 'show', 'destroy'])
            ->parameters(['pesan-masuk' => 'contactMessage'])
            ->names('messages');
        Route::patch('pesan-masuk/{contactMessage}/status', [ContactMessageController::class, 'updateStatus'])
            ->name('messages.status');

        // Halaman statis (Syarat & Ketentuan, Kebijakan Privasi, dst.)
        Route::resource('halaman', PageController::class)
            ->except('show')
            ->parameters(['halaman' => 'staticPage'])
            ->names('pages');

        // Daftar sederhana yang bisa diurutkan
        $contentLists = [
            'keunggulan' => [FeatureController::class, 'features'],
            'statistik' => [CompanyStatController::class, 'stats'],
            'langkah-kpr' => [KprStepController::class, 'kpr-steps'],
            'faq' => [FaqController::class, 'faqs'],
            'media-sosial' => [SocialLinkController::class, 'social-links'],
        ];

        foreach ($contentLists as $uri => [$controller, $name]) {
            Route::resource($uri, $controller)
                ->only(['index', 'store', 'update', 'destroy'])
                ->parameters([$uri => 'id'])
                ->names($name);

            Route::post($uri . '/{id}/pindah', [$controller, 'move'])->name($name . '.move');
        }

        // Khusus admin
        Route::middleware(EnsureUserHasRole::class . ':admin')->group(function () {
            Route::get('/pengaturan', [SettingController::class, 'edit'])->name('settings.edit');
            Route::post('/pengaturan', [SettingController::class, 'update'])->name('settings.update');

            Route::resource('pengguna', UserController::class)
                ->except('show')
                ->parameters(['pengguna' => 'user'])
                ->names('users');
        });
    });

require __DIR__ . '/auth.php';
