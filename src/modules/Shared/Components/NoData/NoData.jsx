import React from 'react'
import nodataImg from '../../../../assets/images/NoData.png'
export default function () {
    return (
        <>
            <div className="text-center">
                <img src={nodataImg} alt="" />
                <h5>No Data!</h5>
                <p>are you sure you want to delete this item ? if you are sure just click on delete it</p>
            </div>
        </>
    )
}
