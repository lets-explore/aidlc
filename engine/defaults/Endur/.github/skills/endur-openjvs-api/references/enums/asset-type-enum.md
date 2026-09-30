# ASSET_TYPE_ENUM

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum ASSET_TYPE_ENUM extends java.lang.Enum< ASSET_TYPE_ENUM >`

No class-level description documented.

## Constants

- `ASSET_TYPE_ASSET`
- `ASSET_TYPE_COLL_PLEDGE`
- `ASSET_TYPE_COLL_THIRD_PARTY`
- `ASSET_TYPE_COLL_TITLE_TRANSFER`
- `ASSET_TYPE_COLLATERAL`
- `ASSET_TYPE_LENDABLE`
- `ASSET_TYPE_LENT`
- `ASSET_TYPE_NO_DELIVERY`
- `ASSET_TYPE_NOSTRO`
- `ASSET_TYPE_PHYSICAL_DELIVERY`
- `ASSET_TYPE_PROVISION`
- `ASSET_TYPE_REPO_COLLATERAL`
- `ASSET_TYPE_SEC_COLL_PYMT`
- `ASSET_TYPE_SEC_INV_PIK`
- `ASSET_TYPE_SEC_INV_PYMT`
- `ASSET_TYPE_SEC_LENDABLE`
- `ASSET_TYPE_SEC_LENT`
- `ASSET_TYPE_SEC_REPO_PIK`
- `ASSET_TYPE_SEC_REPO_PYMT`
- `ASSET_TYPE_SEC_REVERSE_PIK`
- `ASSET_TYPE_SEC_REVERSE_PYMT`
- `ASSET_TYPE_TRADING`

## Constructors

None documented.

## Methods

### `values`

```java
public static ASSET_TYPE_ENUM [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (ASSET_TYPE_ENUM c : ASSET_TYPE_ENUM.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static ASSET_TYPE_ENUM valueOf(java.lang.String name)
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
public static ASSET_TYPE_ENUM fromInt(int id)
```

No description documented.

## Source examples

```java
for (ASSET_TYPE_ENUM c : ASSET_TYPE_ENUM.values()) System.out.println(c);
```

## Provenance

Embedded pages: `ASSET_TYPE_ENUM.html`, `ASSET_TYPE_ENUM_1.html`
