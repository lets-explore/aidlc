# GENERIC_ACTION_CLASS_ERROR

**Package:** `com.olf.openjvs.enums`  
**Kind:** enum  
**Declaration:** `public enum GENERIC_ACTION_CLASS_ERROR extends java.lang.Enum< GENERIC_ACTION_CLASS_ERROR >`

No class-level description documented.

## Constants

- `GenericActionClassError_CantRemoveNativeEntry`
- `GenericActionClassError_ClassIDNotFound`
- `GenericActionClassError_ClassNameClassIDMismatch`
- `GenericActionClassError_ClassNameNotFound`
- `GenericActionClassError_DuplicateClassID`
- `GenericActionClassError_DuplicateClassName`
- `GenericActionClassError_Illegal`
- `GenericActionClassError_InvalidEntryRowNumber`
- `GenericActionClassError_KeyNotFound`
- `GenericActionClassError_MissingClassInfo`
- `GenericActionClassError_OK`

## Constructors

None documented.

## Methods

### `values`

```java
public static GENERIC_ACTION_CLASS_ERROR [] values()
```

Returns an array containing the constants of this enum type, in the order they are declared. This method may be used to iterate over the constants as follows: for (GENERIC_ACTION_CLASS_ERROR c : GENERIC_ACTION_CLASS_ERROR.values()) System.out.println(c);

**Returns:** an array containing the constants of this enum type, in the order they are declared

### `valueOf`

```java
public static GENERIC_ACTION_CLASS_ERROR valueOf(java.lang.String name)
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
public static GENERIC_ACTION_CLASS_ERROR fromInt(int id)
```

No description documented.

## Source examples

```java
for (GENERIC_ACTION_CLASS_ERROR c : GENERIC_ACTION_CLASS_ERROR.values()) System.out.println(c);
```

## Provenance

Embedded pages: `GENERIC_ACTION_CLASS_ERROR.html`, `GENERIC_ACTION_CLASS_ERROR_1.html`
