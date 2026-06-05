<div class="form-group">
    <label for="nama">Nama Produk</label>
    <input
        id="nama"
        name="nama"
        type="text"
        value="{{ old('nama', $product?->nama) }}"
        required
    >
    @error('nama')
        <small class="error-text">{{ $message }}</small>
    @enderror
</div>

<div class="form-group">
    <label for="deskripsi">Deskripsi</label>
    <textarea
        id="deskripsi"
        name="deskripsi"
        rows="4"
    >{{ old('deskripsi', $product?->deskripsi) }}</textarea>
    @error('deskripsi')
        <small class="error-text">{{ $message }}</small>
    @enderror
</div>

<div class="form-grid">
    <div class="form-group">
        <label for="harga">Harga</label>
        <input
            id="harga"
            name="harga"
            type="number"
            min="0"
            step="0.01"
            value="{{ old('harga', $product?->harga) }}"
            required
        >
        @error('harga')
            <small class="error-text">{{ $message }}</small>
        @enderror
    </div>

    <div class="form-group">
        <label for="stok">Stok</label>
        <input
            id="stok"
            name="stok"
            type="number"
            min="0"
            value="{{ old('stok', $product?->stok) }}"
            required
        >
        @error('stok')
            <small class="error-text">{{ $message }}</small>
        @enderror
    </div>
</div>

<div class="actions">
    <a href="{{ route('dashboard.products.index') }}" class="button button-secondary">Batal</a>
    <button type="submit">{{ $submitLabel }}</button>
</div>
