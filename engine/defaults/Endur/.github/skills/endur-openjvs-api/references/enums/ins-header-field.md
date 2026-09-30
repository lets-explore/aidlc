# INS_HEADER_FIELD

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum INS_HEADER_FIELD extends java.lang.Enum< INS_HEADER_FIELD >`

No class-level description documented.

## Constants

- `HDR_CUSIP`
- `HDR_INS_NUM`
- `HDR_ISIN`
- `HDR_MARKET_CONV`
- `HDR_MDO_FORMULA_FORMULA`
- `HDR_MDO_FORMULA_LEN`
- `HDR_MDO_FORMULA_MPROGRAM`
- `HDR_MDO_ID`
- `HDR_MDO_WRAPPER`
- `HDR_NUM_PARAM_REC`
- `HDR_PRICING_MODEL_ID`
- `HDR_TICKER`
- `NUM_HDR_FIELDS`

## Constructors

None documented.

## Methods

### `values`

```java
public static INS_HEADER_FIELD [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (INS_HEADER_FIELD c : INS_HEADER_FIELD.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static INS_HEADER_FIELD valueOf(java.lang.String name)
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
public static INS_HEADER_FIELD fromInt(int id)
```

No description documented.

## Source examples

```java
for (INS_HEADER_FIELD c : INS_HEADER_FIELD.values()) System.out.println(c);
```

## Provenance

Embedded pages: `INS_HEADER_FIELD.html`, `INS_HEADER_FIELD_1.html`
