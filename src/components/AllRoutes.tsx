import React, { Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'

const LazyWrapper = ({ children }: { children: any }) => {
    return (
        <Suspense>
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                <p style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: "translate(-50% , -50%)",
                }}>
                    Loading...
                </p>
            </div>
            {children}
        </Suspense>
    )
}

function AllRoutes() {
    return (
        <>
            <Routes>
                <Route />
            </Routes>
        </>
    )
}

export default AllRoutes