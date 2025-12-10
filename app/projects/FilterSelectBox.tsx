
export default function FilterSelectBox({ categories } : any) {
    return (
        <div className="filter-select-box">
            <button className="filter-select" data-select>
                <div className="select-value" data-selecct-value>Select category</div>
                <div className="select-icon">
                    {/* // @ts-ignore
//<ion-icon name="chevron-down"></ion-icon> */}
                </div>
            </button>
            
            <ul className="select-list">
                {categories.map(({label}, index) => (
                    <li className="select-item" key={index}>
                        <button data-select-item>{label}</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
