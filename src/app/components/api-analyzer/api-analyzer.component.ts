import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Encabezado {
  habilitado: boolean;
  clave: string;
  valor: string;
}

interface Parametro {
  habilitado: boolean;
  clave: string;
  valor: string;
}

interface FormDataParam {
  habilitado: boolean;
  clave: string;
  tipo: 'text' | 'file';
  valor: any;
}

@Component({
  selector: 'app-api-analyzer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './api-analyzer.component.html',
  styleUrls: ['./api-analyzer.component.css']
})
export class ApiAnalyzerComponent {

  seccionActiva = 'params';

  solicitud = {
    url: '',
    metodo: 'GET',
    body: '',
    tipoBody: 'JSON',
    nombreDto: '',
    nombrePaquete: '',
    lenguaje: 'JAVA'
  };

  encabezados: Encabezado[] = [
    { habilitado: true, clave: '', valor: '' }
  ];

  parametros: Parametro[] = [
    { habilitado: true, clave: '', valor: '' }
  ];

  formDataParams: FormDataParam[] = [
    { habilitado: true, clave: '', tipo: 'text', valor: '' }
  ];

  tiposBody = [
    'JSON',
    'TEXT',
    'form-data'
  ];

  metodos = [
    'GET',
    'POST',
    'PUT',
    'PATCH',
    'DELETE'
  ];

  lenguajes = [
    'JAVA',
    'TYPESCRIPT',
    'PYTHON',
    'PHP',
    'C#'
  ];

  agregarEncabezado() {
    this.encabezados.push({
      habilitado: true,
      clave: '',
      valor: ''
    });
  }

  eliminarEncabezado(index: number) {
    this.encabezados.splice(index, 1);
  }

  agregarParametro() {
    this.parametros.push({
      habilitado: true,
      clave: '',
      valor: ''
    });
  }

  eliminarParametro(index: number) {
    this.parametros.splice(index, 1);
  }

  agregarFormData() {
    this.formDataParams.push({
      habilitado: true,
      clave: '',
      tipo: 'text',
      valor: ''
    });
  }

  eliminarFormData(index: number) {
    this.formDataParams.splice(index, 1);
  }

  cambiarTipoFormData(index: number) {

    const param = this.formDataParams[index];

    if (param.tipo === 'file') {
      param.valor = null;
    } else {
      param.valor = '';
    }

  }

  seleccionarArchivoFormData(event: any, index: number) {

    const archivo = event.target.files[0];

    if (archivo) {
      this.formDataParams[index].valor = archivo;
    }

  }

  mostrarBody(): boolean {
    return ['POST', 'PUT', 'PATCH', 'DELETE'].includes(this.solicitud.metodo);
  }

  generarUrlFinal(): string {

    if (!this.solicitud.url) return '';

    const params = this.parametros
      .filter(p => p.habilitado && p.clave)
      .map(p =>
        `${encodeURIComponent(p.clave)}=${encodeURIComponent(p.valor)}`
      )
      .join('&');

    if (!params) return this.solicitud.url;

    return `${this.solicitud.url}?${params}`;
  }

  analizarApi() {

    const encabezadosActivos = this.encabezados
      .filter(e => e.habilitado && e.clave);

    const parametrosActivos = this.parametros
      .filter(p => p.habilitado && p.clave);

    const formDataActivos = this.formDataParams
      .filter(f => f.habilitado && f.clave);

    const payloadSolicitud = {
      ...this.solicitud,
      encabezados: encabezadosActivos,
      parametros: parametrosActivos,
      formData: formDataActivos
    };

    console.log('Solicitud enviada:', payloadSolicitud);

  }

}