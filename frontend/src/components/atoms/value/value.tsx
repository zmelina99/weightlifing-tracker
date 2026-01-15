import React from 'react';
import styles from './value.module.scss';

export const Value = ({title, value}) => {
    const {Value, Value__Title, Value__Description} = styles;
    return (
        <div className={Value}>
            <h1 className={Value__Title}>{value}</h1>
            <h3 className={Value__Description}>{title}</h3>
        </div>
    );
};

export default Value;