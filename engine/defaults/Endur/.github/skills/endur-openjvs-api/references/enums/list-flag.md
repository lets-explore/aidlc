# LIST_FLAG

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum LIST_FLAG extends java.lang.Enum< LIST_FLAG >`

No class-level description documented.

## Constants

- `ALL_PAYMENTS_IN_LIST`
- `ALL_PHYSCASH_IN_LIST`
- `ALL_PROFILE_IN_LIST`
- `ALL_RESET_IN_LIST`
- `CURRENT_PAYMENTS_IN_LIST`
- `CURRENT_PHYSCASH_IN_LIST`
- `CURRENT_PROFILE_IN_LIST`
- `CURRENT_RESET_IN_LIST`

## Constructors

None documented.

## Methods

### `values`

```java
public static LIST_FLAG [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (LIST_FLAG c : LIST_FLAG.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static LIST_FLAG valueOf(java.lang.String name)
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
public static LIST_FLAG fromInt(int id)
```

No description documented.

## Source examples

```java
for (LIST_FLAG c : LIST_FLAG.values()) System.out.println(c);
```

## Provenance

Embedded pages: `LIST_FLAG.html`, `LIST_FLAG_1.html`
