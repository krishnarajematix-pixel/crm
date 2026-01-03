import { Outlet, NavLink } from 'react-router-dom';

const SalesModuleShell = () => {
    return (
        <div className="h-full w-full">
            {/* Module Content */}
            <div className="h-full w-full">
                <Outlet />
            </div>
        </div>
    );
};

export default SalesModuleShell;
