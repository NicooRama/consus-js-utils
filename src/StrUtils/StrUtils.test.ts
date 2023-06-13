import {StrUtils} from "./StrUtils";

describe('StrUtils', () => {
    describe('stringArrayToText', () => {
        it('converts ["foo"] to "foo" successfully', () => {
            const phrases = ['foo']
            expect(StrUtils.stringArrayToText(phrases)).toEqual('foo')
        });
        it('converts ["foo","bar"] to "foo y bar" successfully', () => {
            const phrases = ['foo', 'bar'];
            expect(StrUtils.stringArrayToText(phrases)).toEqual('foo y bar')
        });
        it('converts ["foo","bar","zaz"] to "foo, bar y zaz" successfully', () => {
            const phrases = ['foo', 'bar', 'zaz']
            expect(StrUtils.stringArrayToText(phrases)).toEqual('foo, bar y zaz')
        });
    });

    describe('removeEmojis', () => {
        it('should remove emojis successfully', () => {
            expect(StrUtils.removeEmojis('🦈Frescos')).toEqual('Frescos');
        });
        it('should remove other emojis successfully', () => {
            expect(StrUtils.removeEmojis('🦐REBOZADOS CRUDOS')).toEqual('REBOZADOS CRUDOS');
        });
    });
})
