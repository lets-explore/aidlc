# INS_PRICE_COMPLEXITY_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum INS_PRICE_COMPLEXITY_ENUM extends java.lang.Enum< INS_PRICE_COMPLEXITY_ENUM >`

No class-level description documented.

## Constants

- `INS_PRICE_COMPLEXITY_AVERAGE`
- `INS_PRICE_COMPLEXITY_COMPLEX`
- `INS_PRICE_COMPLEXITY_EFP_TRIGGER`
- `INS_PRICE_COMPLEXITY_FIXED`
- `INS_PRICE_COMPLEXITY_FORMULA`
- `INS_PRICE_COMPLEXITY_INDEX`
- `INS_PRICE_COMPLEXITY_MAXIMUM`
- `INS_PRICE_COMPLEXITY_MINIMUM`
- `INS_PRICE_COMPLEXITY_SUM`
- `INS_PRICE_COMPLEXITY_TIERED`
- `INS_PRICE_COMPLEXITY_UNKNOWN`

## Constructors

None documented.

## Methods

### `values`

```java
public static INS_PRICE_COMPLEXITY_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (INS_PRICE_COMPLEXITY_ENUM c : INS_PRICE_COMPLEXITY_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static INS_PRICE_COMPLEXITY_ENUM valueOf(java.lang.String name)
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
public static INS_PRICE_COMPLEXITY_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (INS_PRICE_COMPLEXITY_ENUM c : INS_PRICE_COMPLEXITY_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `INS_PRICE_COMPLEXITY_ENUM.html`, `INS_PRICE_COMPLEXITY_ENUM_1.html`
