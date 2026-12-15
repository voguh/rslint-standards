export class Base {}

export class MissingSuper extends Base {
    constructor() {} // expect: constructor-super
}

export class ThisBeforeSuper extends Base {
    constructor() {
        this.a = 1; // expect: no-this-before-super
        super();
    }
}

export class ValidDerived extends Base {
    constructor() {
        super();
        this.a = 1;
    }
}

export class Accessors {
    static get value() {
        return 1;
    }

    static set other(_v) {} // expect: accessor-pairs

    get paired() {
        return 1;
    }

    set paired(_v) {}
}
