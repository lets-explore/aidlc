# FEE_TYPE_DEF

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum FEE_TYPE_DEF extends java.lang.Enum< FEE_TYPE_DEF >`

No class-level description documented.

## Constants

- `FEE_TYPE_DEF_CIRCLE_BOOKOUT`
- `FEE_TYPE_DEF_CORRECTION_PYMT`
- `FEE_TYPE_DEF_DELIVERY_TICKET`
- `FEE_TYPE_DEF_INTERNAL_TRANSFER`
- `FEE_TYPE_DEF_MAX_SYSTEM_ID`
- `FEE_TYPE_DEF_PARCEL`
- `FEE_TYPE_DEF_PROVISIONAL_PRICE`
- `FEE_TYPE_DEF_RATE`
- `FEE_TYPE_DEF_TRANSPORT_AGREEMENT_FEE`

## Constructors

None documented.

## Methods

### `values`

```java
public static FEE_TYPE_DEF [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (FEE_TYPE_DEF c : FEE_TYPE_DEF.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static FEE_TYPE_DEF valueOf(java.lang.String name)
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
public static FEE_TYPE_DEF fromInt(int id)
```

No description documented.

## Source examples

```java
for (FEE_TYPE_DEF c : FEE_TYPE_DEF.values()) System.out.println(c);
```

## Provenance

Embedded pages: `FEE_TYPE_DEF.html`, `FEE_TYPE_DEF_1.html`
