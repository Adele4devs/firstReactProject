function FilterSidebar({
  selectedCategories,
  setSelectedCategories,
  priceFilter,
  setPriceFilter,
}) {
  const categories = [
    "People",
    "Premium",
    "Pets",
    "Food",
    "Landmarks",
    "Cities",
    "Nature",
  ];

  const handleCategoryChange = (categ) => {
    if (selectedCategories.includes(categ)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== categ));
    } else {
      setSelectedCategories([...selectedCategories, categ]);
    }
  };

  const handlePriceChange = (value) => {
    if (priceFilter.includes(value)) {
      setPriceFilter(priceFilter.filter((p) => p !== value));
    } else {
      setPriceFilter([...priceFilter, value]);
    }
  };

  return (
    <>
      <div className="sidebar-container">
        <aside className="sidebar">
          <div className="catFilterContainer">
            <h4>Category</h4>
            {categories.map((categ) => (
              <label key={categ}>
                <input
                  className="filterCategory"
                  type="checkbox"
                  checked={selectedCategories.includes(categ)}
                  onChange={() => handleCategoryChange(categ)}
                />
                {categ}
              </label>
            ))}
          </div>
          <div className="line"></div>
          <div className="priceFilterContainer">
            <h4>Price range</h4>
            <label>
              <input
                className="filterPrice"
                name="priceRange"
                type="checkbox"
                checked={priceFilter.includes("under20")}
                onChange={() => handlePriceChange("under20")}
              />
              Lower than $20
            </label>
            <label>
              <input
                name="priceRange"
                className="filterPrice"
                type="checkbox"
                checked={priceFilter.includes("20to100")}
                onChange={() => handlePriceChange("20to100")}
              />
              $20 - $100
            </label>
            <label>
              <input
                name="priceRange"
                className="filterPrice"
                type="checkbox"
                checked={priceFilter.includes("101to200")}
                onChange={() => handlePriceChange("101to200")}
              />
              $101 - $200
            </label>
            <label>
              <input
                name="priceRange"
                className="filterPrice"
                type="checkbox"
                checked={priceFilter.includes("over200")}
                onChange={() => handlePriceChange("over200")}
              />
              More than $200
            </label>
          </div>
        </aside>
      </div>
    </>
  );
}

export default FilterSidebar;
