import ObjectGrid from './ObjectGrid';

export default {
    title: 'Grid/ObjectGrid',
    component: ObjectGrid,
    args: {
        position: '1,1 NORTH',
    },
};

export const CenterNorth = {
    args: {
        position: '2,2 NORTH',
    },
};

export const EdgeSouthWest = {
    args: {
        position: '0,0 SOUTH',
    },
};

export const EdgeNorthWest = {
    args: {
        position: '4,4 WEST',
    },
};

export const InvalidInput = {
    args: {
        position: '7,1 NORTH',
    },
};

export const EmptyInput = {
    args: {
        position: '',
    },
};
