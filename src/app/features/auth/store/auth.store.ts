import { inject } from '@angular/core';
import { role } from '@core/shared/types/role.type';
import { user } from '@core/shared/types/user.type';
import {
  patchState,
  signalStore,
  withHooks,
  withMethods,
  withState,
} from '@ngrx/signals';
import { AuthService } from '../service/auth.service';
import { firstValueFrom } from 'rxjs';
import { loginUserData } from '../models/login.type';
import { keys } from '../const/keys.const';
type authStoreValue = {
  user: user | null;
  rol: role | null;
  token: string | null;
  isLogin: boolean;
};

export const authStoreInitialValue: authStoreValue = {
  user: null,
  rol: null,
  token: null,
  isLogin: false,
};

export const AuthStore = signalStore(
  { providedIn: 'root' },
  withState(authStoreInitialValue),
  withMethods((store, authService = inject(AuthService)) => ({
    async currentUser() {
      try {
        const data = await firstValueFrom(authService.GetCurrentUser());
        return data;
      } catch (error) {
        throw error;
      }
    },
    async login(user: loginUserData) {
      try {
        const data = await firstValueFrom(authService.Login(user));
        return data;
      } catch (error) {
        throw error;
      }
    },
    setUser(user: user) {
      sessionStorage.setItem(keys.usuario, JSON.stringify(user));
      patchState(store, { user });
    },
    setRol(rol: role) {
      sessionStorage.setItem(keys.rol, JSON.stringify(rol));
      patchState(store, { rol });
    },
    setToken(token: string) {
      sessionStorage.setItem(keys.token, JSON.stringify(token));
      patchState(store, { token });
    },
    setIsLogin() {
      patchState(store, { isLogin: true });
    },

    resetIsLogin() {
      patchState(store, { isLogin: authStoreInitialValue.isLogin });
    },
    resetRol() {
      patchState(store, { rol: authStoreInitialValue.rol });
    },
    resetUser() {
      patchState(store, { user: authStoreInitialValue.user });
    },
    resetAuth() {
      patchState(store, authStoreInitialValue);
    },
    deleteSessionData() {
      sessionStorage.removeItem(keys.rol);
      sessionStorage.removeItem(keys.token);
      sessionStorage.removeItem(keys.usuario);
    },
  })),
  withHooks((store) => {
    return {
      onInit() {
        const usuario = sessionStorage.getItem(keys.usuario);
        const rol = sessionStorage.getItem(keys.rol);
        const token = sessionStorage.getItem(keys.token);

        if (rol && usuario) {
          console.log('se seteo: ', rol, usuario, token);
          store.setRol(JSON.parse(rol));
          store.setUser(JSON.parse(usuario));
          store.setIsLogin();
        }
      },
    };
  })
);
