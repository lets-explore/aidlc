# INS_PRICE_IDX_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum INS_PRICE_IDX_TYPE extends java.lang.Enum< INS_PRICE_IDX_TYPE >`

No class-level description documented.

## Constants

- `INS_PRICING_IDX_NUM_TYPES`
- `INS_PRICING_IDX_TYPE_ADJUSTMENT`
- `INS_PRICING_IDX_TYPE_CAP`
- `INS_PRICING_IDX_TYPE_CONVERSION`
- `INS_PRICING_IDX_TYPE_FLOOR`
- `INS_PRICING_IDX_TYPE_PRICE`
- `INS_PRICING_IDX_TYPE_PRICE_VAR_TRANSPORT`
- `INS_PRICING_IDX_TYPE_TARIFF`
- `INS_PRICING_IDX_TYPE_TRANSPORT_FEE`

## Constructors

None documented.

## Methods

### `values`

```java
public static INS_PRICE_IDX_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (INS_PRICE_IDX_TYPE c : INS_PRICE_IDX_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static INS_PRICE_IDX_TYPE valueOf(java.lang.String name)
```

Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.)

**Parameters**
- name - the name of the enum constant to be returned.

**Returns:** the enum constant with the specified name

**Throws**
- java.lang.IllegalArgumentException - if this enum type has no constant with the specified name
- java.lang.NullPointerException - if the argument is null

### `toInt`

```java
public final int toInt()
```

No description documented.

### `jvsValue`

```java
@Deprecated public final int jvsValue()
```

Deprecated.

### `fromInt`

```java
public static INS_PRICE_IDX_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (INS_PRICE_IDX_TYPE c : INS_PRICE_IDX_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `INS_PRICE_IDX_TYPE.html`, `INS_PRICE_IDX_TYPE_1.html`
