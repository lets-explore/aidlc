# REPO_CASH_SETTLEMENT_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum REPO_CASH_SETTLEMENT_TYPE extends java.lang.Enum< REPO_CASH_SETTLEMENT_TYPE >`

No class-level description documented.

## Constants

- `REPO_COLL_SUBST_CASH`
- `REPO_FINAL_INTEREST`
- `REPO_FINAL_PROCEEDS`
- `REPO_INITIAL_INTEREST`
- `REPO_INITIAL_PROCEEDS`
- `REPO_INTRA_DAY_FEE`
- `REPO_SETTLEMENT_FEE`
- `REPO_SETTLEMENT_TAX_FEE`

## Constructors

None documented.

## Methods

### `values`

```java
public static REPO_CASH_SETTLEMENT_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (REPO_CASH_SETTLEMENT_TYPE c : REPO_CASH_SETTLEMENT_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static REPO_CASH_SETTLEMENT_TYPE valueOf(java.lang.String name)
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
public static REPO_CASH_SETTLEMENT_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (REPO_CASH_SETTLEMENT_TYPE c : REPO_CASH_SETTLEMENT_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `REPO_CASH_SETTLEMENT_TYPE.html`, `REPO_CASH_SETTLEMENT_TYPE_1.html`
