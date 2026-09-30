# REF_DATA_STATUS_TYPE

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum REF_DATA_STATUS_TYPE extends java.lang.Enum< REF_DATA_STATUS_TYPE >`

No class-level description documented.

## Constants

- `REF_DATA_AMENDMENT_PENDING`
- `REF_DATA_AUTHORIZED_STATUS`
- `REF_DATA_CANCEL_AMENDMENT`
- `REF_DATA_PENDING_STATUS`
- `REF_DATA_SUSPENDED_STATUS`
- `REF_DATA_TEMPLATE`
- `REF_DATA_TEMPLATE_AMEND`
- `REF_DATA_TEMPLATE_PENDING`
- `REF_DATA_TEMPLATE_SUSPEND`

## Constructors

None documented.

## Methods

### `values`

```java
public static REF_DATA_STATUS_TYPE [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (REF_DATA_STATUS_TYPE c : REF_DATA_STATUS_TYPE.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static REF_DATA_STATUS_TYPE valueOf(java.lang.String name)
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
public static REF_DATA_STATUS_TYPE fromInt(int id)
```

No description documented.

## Source examples

```java
for (REF_DATA_STATUS_TYPE c : REF_DATA_STATUS_TYPE.values()) System.out.println(c);
```

## Provenance

Embedded pages: `REF_DATA_STATUS_TYPE.html`, `REF_DATA_STATUS_TYPE_1.html`
