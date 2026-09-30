# STL_PPA_APPROVAL_ACTION

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum STL_PPA_APPROVAL_ACTION extends java.lang.Enum< STL_PPA_APPROVAL_ACTION >`

No class-level description documented.

## Constants

- `PPA_APPROVAL_ACTION_APPROVE`
- `PPA_APPROVAL_ACTION_IGNORE`
- `PPA_APPROVAL_ACTION_PENDING`

## Constructors

None documented.

## Methods

### `values`

```java
public static STL_PPA_APPROVAL_ACTION [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (STL_PPA_APPROVAL_ACTION c : STL_PPA_APPROVAL_ACTION.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static STL_PPA_APPROVAL_ACTION valueOf(java.lang.String name)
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
public static STL_PPA_APPROVAL_ACTION fromInt(int id)
```

No description documented.

## Source examples

```java
for (STL_PPA_APPROVAL_ACTION c : STL_PPA_APPROVAL_ACTION.values()) System.out.println(c);
```

## Provenance

Embedded pages: `STL_PPA_APPROVAL_ACTION.html`, `STL_PPA_APPROVAL_ACTION_1.html`
