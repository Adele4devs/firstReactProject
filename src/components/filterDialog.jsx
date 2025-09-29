import { useRef, useEffect } from "react";

function MobileFilterDialog({
  selectedCategories,
  setSelectedCategories,
  priceFilter,
  setPriceFilter,
  isOpen,
  onClose,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!dialogRef.current) return;

    if (isOpen && !dialogRef.current.open) {
      dialogRef.current.showModal();
    } else if (!isOpen && dialogRef.current.open) {
      dialogRef.current.close();
    }
  }, [isOpen]);

  const categories = [
    "People",
    "Food",
    "Landmarks",
    "Pets",
    "Premium",
    "Cars",
    "Cities",
  ];

  const handleCategoryChange = (cat) => {
    if (selectedCategories.includes(cat)) {
      setSelectedCategories(selectedCategories.filter((c) => c !== cat));
    } else {
      setSelectedCategories([...selectedCategories, cat]);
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
      <dialog id="filterDialog" ref={dialogRef}>
        <div className="head">
          <h1>Filter</h1>
          <button className="closeXbtn" id="closeDialog" onClick={onClose}>
            ✖
          </button>
        </div>
        <div className="catFilterContainer">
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
        <div className="filterDialogBtns">
          <button
            type="button"
            className="clearFilter"
            id="clearFilter"
            onClick={() => {
              setSelectedCategories([]);
              onClose();
            }}
          >
            Clear
          </button>
          <button
            type="button"
            className="saveFilter"
            id="saveFilter"
            onClick={onClose}
          >
            Save
          </button>
        </div>
      </dialog>
    </>
  );
}

export default MobileFilterDialog;
