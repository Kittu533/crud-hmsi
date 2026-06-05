<header class="site-header">
    <div class="container header-inner">
        <div>
            <a href="{{ route('dashboard.products.index') }}" class="brand">Manajemen Toko</a>
            <p class="subtitle">Project belajar CRUD Laravel</p>
        </div>

        <nav class="nav">
            <a href="{{ route('dashboard.products.index') }}">Daftar Produk</a>
            <a href="{{ route('dashboard.products.create') }}">Tambah Produk</a>
        </nav>
    </div>
</header>
