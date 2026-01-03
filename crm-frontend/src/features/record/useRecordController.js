import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { appStore } from '../../core/state/store';
import { SchemaRegistry } from '../../core/schema/schemaRegistry';

export const useRecordController = (moduleName) => {
    const { id } = useParams();
    const [data, setData] = useState(null);
    const [schema, setSchema] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // 1. Load Schema
        const moduleSchema = SchemaRegistry.getSchema(moduleName);
        if (!moduleSchema) {
            console.error(`No schema found for module: ${moduleName}`);
            setLoading(false);
            return;
        }
        setSchema(moduleSchema);

        // 2. Load Data from Store
        const fetchRecord = () => {
            const state = appStore.getState();
            const moduleData = state.entities[moduleName];

            if (moduleData && moduleData.byId[id]) {
                setData(moduleData.byId[id]);
            } else {
                setData(null);
            }
            setLoading(false);
        };

        fetchRecord();

        const unsubscribe = appStore.subscribe(() => {
            fetchRecord();
        });

        return () => unsubscribe();
    }, [moduleName, id]);

    return {
        data,
        schema,
        isLoading: loading,
        recordId: id
    };
};
