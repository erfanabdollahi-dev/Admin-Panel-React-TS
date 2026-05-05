
const Table = () => {
    return (
        <div className="default-table">
            <h1 className="default-title">محصولات رو به اتمام</h1>
            <div className="default-table-container">
                <table className="default-table-inner">
                    <thead className="default-table-head">
                        <tr className="default-table-row">
                            <th scope="col" className="default-th">
                                #
                            </th>
                            <th scope="col" className="default-th">
                                دسته
                            </th>
                            <th scope="col" className="default-th">
                                عنوان
                            </th>
                            <th scope="col" className="default-th">
                                وضعیت
                            </th>
                            <th scope="col" className="default-th">
                                عملیات
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="default-tr">
                            <th scope="row" className="default-td-index">
                                1
                            </th>
                            <td className="default-td">دسته شماره فلان</td>
                            <td className="default-td">محصول فلان</td>
                            <td className="default-td">پایان یافت</td>
                            <td className="default-td-action">
                                <a href="#" className="default-action-link">
                                    حذف
                                </a>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Table;
