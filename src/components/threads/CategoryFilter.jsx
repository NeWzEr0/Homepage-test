import PropTypes from 'prop-types';

function CategoryFilter({ categories, activeCategory, onChange }) {
  return (
    <div className="category-filter panel">
      <h3>Filter Kategori</h3>
      <div className="category-filter-options">
        <button
          type="button"
          className={`chip ${activeCategory === 'all' ? 'active' : ''}`}
          onClick={() => onChange('all')}
        >
          Semua
        </button>
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            className={`chip ${activeCategory === category ? 'active' : ''}`}
            onClick={() => onChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}

CategoryFilter.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.string).isRequired,
  activeCategory: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};

export default CategoryFilter;
