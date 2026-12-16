export class Base {}

export class MissingSuper extends Base {
    constructor() {}
}

export class ThisBeforeSuper extends Base {
    constructor() {
        this.a = 1;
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

    static set other(_v) {}

    get paired() {
        return 1;
    }

    set paired(_v) {}
}
