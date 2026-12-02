import { EventEmitter } from './EventEmitter';
export const obj = {
    count: 0,
    _onClick: null,

    subscribe() {
        if (this._onClick) {
            return;
        }
        this._onClick = () => {
            this.count += 1;
        };
        EventEmitter.on('click', this._onClick);
    },

    unsubscribe() {
        if (!this._onClick) {
            return;
        }
        EventEmitter.off('click', this._onClick);
        this._onClick = null;
    },
};

export const obj1 = {
    first(...args) {
        this.second(...args.reverse());
    },
    second() {},
};
